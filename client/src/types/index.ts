// 项目类型
export interface Project {
  id: string
  name: string
  description?: string
  createdAt: string
  updatedAt: string
}

// 任务类型（看板卡片）
export interface Task {
  id: string
  projectId: string
  title: string
  description?: string
  status: 'plan' | 'design' | 'develop' | 'test' | 'done'
  assignee?: string
  priority: 'low' | 'medium' | 'high'
  sortOrder: number
  createdAt: string
  updatedAt: string
}

// 策划文档
export interface DesignDoc {
  id: string
  projectId: string
  section: string
  content: string
  updatedAt: string
}

// Blockly 工作区状态
export interface BlockState {
  id: string
  projectId: string
  workspaceXml: string
  updatedAt: string
}

// 精灵资源
export interface Sprite {
  id: string
  projectId: string
  name: string
  type: 'image' | 'audio' | 'animation'
  config: Record<string, any>
}

// 迭代记录
export interface Iteration {
  id: string
  projectId: string
  version: string
  changes: string
  reason?: string
  author: string
  screenshot?: string
  createdAt: string
}

// 数据库表结构
export interface DatabaseSchema {
  projects: Project[]
  tasks: Task[]
  designDocs: DesignDoc[]
  blockStates: BlockState[]
  sprites: Sprite[]
  iterations: Iteration[]
}