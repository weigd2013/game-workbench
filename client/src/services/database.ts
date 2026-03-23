import initSqlJs, { Database } from 'sql.js'
import type { Project, Task } from '../types'

let db: Database | null = null

export async function initDatabase() {
  if (db) return db

  try {
    const SQL = await initSqlJs({
      locateFile: (_file) => `/sql-wasm.wasm`
    })

    db = new SQL.Database()
    createTables()

    // 检查是否有默认数据，如果没有则初始化
    const hasProjects = db.exec("SELECT COUNT(*) as count FROM projects")
    if (hasProjects[0]?.values[0][0] === 0) {
      createDefaultData()
    }

    return db
  } catch (error) {
    console.error('Failed to initialize database:', error)
    throw error
  }
}

function createTables() {
  if (!db) return

  // 项目表
  db.exec(`
    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )
  `)

  // 任务表
  db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
      id TEXT PRIMARY KEY,
      project_id TEXT REFERENCES projects(id),
      title TEXT NOT NULL,
      description TEXT,
      status TEXT DEFAULT 'plan',
      assignee TEXT,
      priority TEXT,
      sort_order INTEGER,
      created_at TEXT,
      updated_at TEXT
    )
  `)

  // 策划文档表
  db.exec(`
    CREATE TABLE IF NOT EXISTS design_docs (
      id TEXT PRIMARY KEY,
      project_id TEXT REFERENCES projects(id),
      section TEXT NOT NULL,
      content TEXT,
      updated_at TEXT
    )
  `)

  // Blockly 状态表
  db.exec(`
    CREATE TABLE IF NOT EXISTS block_states (
      id TEXT PRIMARY KEY,
      project_id TEXT REFERENCES projects(id),
      workspace_xml TEXT NOT NULL,
      updated_at TEXT
    )
  `)

  // 精灵资源表
  db.exec(`
    CREATE TABLE IF NOT EXISTS sprites (
      id TEXT PRIMARY KEY,
      project_id TEXT REFERENCES projects(id),
      name TEXT NOT NULL,
      type TEXT,
      config TEXT
    )
  `)

  // 迭代记录表
  db.exec(`
    CREATE TABLE IF NOT EXISTS iterations (
      id TEXT PRIMARY KEY,
      project_id TEXT REFERENCES projects(id),
      version TEXT,
      changes TEXT NOT NULL,
      reason TEXT,
      author TEXT,
      screenshot TEXT,
      created_at TEXT
    )
  `)
}

function createDefaultData() {
  if (!db) return

  const now = new Date().toISOString()

  // 创建默认项目
  db.exec(`
    INSERT INTO projects (id, name, description, created_at, updated_at)
    VALUES ('default-project', '太空冒险游戏', '父子合作的第一款游戏', '${now}', '${now}')
  `)

  // 创建默认任务
  const defaultTasks = [
    ['设计游戏剧情', 'plan', '爸爸', 'high', 1],
    ['绘制游戏地图', 'design', '儿子', 'medium', 2],
    ['实现角色移动', 'develop', '爸爸', 'high', 3],
    ['测试游戏平衡', 'test', '父子', 'medium', 4]
  ]

  defaultTasks.forEach(([title, status, assignee, priority, order], index) => {
    const id = `task-${index + 1}`
    db!.exec(`
      INSERT INTO tasks (id, project_id, title, status, assignee, priority, sort_order, created_at, updated_at)
      VALUES ('${id}', 'default-project', '${title}', '${status}', '${assignee}', '${priority}', ${order}, '${now}', '${now}')
    `)
  })
}

export async function getProjects(): Promise<Project[]> {
  const database = await initDatabase()
  const result = database.exec('SELECT * FROM projects ORDER BY created_at DESC')

  if (result.length === 0) return []

  return result[0].values.map((row: any) => ({
    id: row[0],
    name: row[1],
    description: row[2],
    createdAt: row[3],
    updatedAt: row[4]
  }))
}

export async function getTasks(projectId: string): Promise<Task[]> {
  const database = await initDatabase()
  const stmt = database.prepare('SELECT * FROM tasks WHERE project_id = ? ORDER BY sort_order')
  stmt.bind([projectId])

  const tasks: Task[] = []
  while (stmt.step()) {
    const row = stmt.getAsObject()
    tasks.push({
      id: row.id as string,
      projectId: row.project_id as string,
      title: row.title as string,
      description: row.description as string,
      status: row.status as Task['status'],
      assignee: row.assignee as string,
      priority: row.priority as Task['priority'],
      sortOrder: row.sort_order as number,
      createdAt: row.created_at as string,
      updatedAt: row.updated_at as string
    })
  }
  stmt.free()

  return tasks
}

export async function saveTask(task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }): Promise<string> {
  const database = await initDatabase()
  const now = new Date().toISOString()
  const id = task.id || `task-${Date.now()}`

  database.exec(`
    INSERT OR REPLACE INTO tasks (id, project_id, title, description, status, assignee, priority, sort_order, created_at, updated_at)
    VALUES ('${id}', '${task.projectId}', '${task.title}', '${task.description || ''}',
            '${task.status}', '${task.assignee || ''}', '${task.priority}', ${task.sortOrder},
            '${now}', '${now}')
  `)

  return id
}

export async function deleteTask(taskId: string): Promise<void> {
  const database = await initDatabase()
  database.exec(`DELETE FROM tasks WHERE id = '${taskId}'`)
}

export function exportDatabase(): Uint8Array {
  if (!db) throw new Error('Database not initialized')
  return db.export()
}

export function importDatabase(data: Uint8Array): void {
  if (!db) throw new Error('Database not initialized')
  db.close()
  db = new (initSqlJs as any).Database(data)
}