# 技术架构文档

## 系统架构图

```
┌─────────────────────────────────────────────────────────┐
│                         浏览器                              │
├─────────────────────────────────────────────────────────┤
│  React SPA (Vite)                                         │
│  ┌──────────────────────────────────────────────────┐   │
│  │  Tab Navigation (看板/策划/工坊/迭代)             │   │
│  ├──────────────────────────────────────────────────┤   │
│  │  Pages:                                           │   │
│  │  ├── Board (项目看板 - 拖拽任务卡片)              │   │
│  │  ├── Design (游戏策划 - 表单编辑)                 │   │
│  │  ├── Engine (游戏工坊 - Blockly + Canvas)        │   │
│  │  └── Iteration (迭代记录 - 时间线)                │   │
│  ├──────────────────────────────────────────────────┤   │
│  │  Storage Service (sql.js + SQLite)              │   │
│  └──────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
                            │
                            │ IndexedDB API
                            ▼
┌─────────────────────────────────────────────────────────┐
│  Browser Storage (IndexedDB)                              │
│  Key: game-workbench-db                                    │
│  Value: SQLite Database File                             │
│  Tables: projects, tasks, designs, blocks, sprites...     │
└─────────────────────────────────────────────────────────┘
```

---

## 前端技术栈

### 核心框架
- **React 18**：UI 框架
- **Vite**：构建工具，快速开发体验
- **TypeScript**：类型安全
- **React Router DOM**：客户端路由

### UI 组件
- **Tailwind CSS**：原子化 CSS 框架
- **shadcn/ui**：基于 Radix UI 的无样式组件库
- **Lucide React**：图标库

### 图形化编程
- **Google Blockly**：可视化块编程编辑器

### 数据存储
- **sql.js**：SQLite 的 WebAssembly 版本
- **IndexedDB**：浏览器持久化存储
- **SQLite 数据库**：完整的关系型数据库

### 其他工具
- **date-fns**：日期处理
- **class-variance-authority**、**clsx**、**tailwind-merge**：样式合并工具

---

## 数据库设计（SQLite）

### 表结构

```sql
-- 项目表
CREATE TABLE projects (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

-- 任务表（看板卡片）
CREATE TABLE tasks (
  id TEXT PRIMARY KEY,
  project_id TEXT REFERENCES projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'plan',  -- plan/develop/test/done
  assignee TEXT,               -- dad/kid
  priority TEXT,               -- high/medium/low
  sort_order INTEGER,
  created_at TEXT,
  updated_at TEXT
);

-- 策划文档表
CREATE TABLE design_docs (
  id TEXT PRIMARY KEY,
  project_id TEXT REFERENCES projects(id) ON DELETE CASCADE,
  section TEXT NOT NULL,       -- overview/worldview/characters/rules/levels/knowledge
  content TEXT,
  updated_at TEXT
);

-- Blockly 积木状态表
CREATE TABLE block_states (
  id TEXT PRIMARY KEY,
  project_id TEXT REFERENCES projects(id) ON DELETE CASCADE,
  workspace_xml TEXT NOT NULL, -- Blockly 工作区 XML
  updated_at TEXT
);

-- 精灵资源表
CREATE TABLE sprites (
  id TEXT PRIMARY KEY,
  project_id TEXT REFERENCES projects(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  type TEXT,                   -- character/obstacle/background
  config TEXT                  -- JSON: 位置、大小、属性
);

-- 迭代记录表
CREATE TABLE iterations (
  id TEXT PRIMARY KEY,
  project_id TEXT REFERENCES projects(id) ON DELETE CASCADE,
  version TEXT,
  changes TEXT NOT NULL,
  reason TEXT,
  author TEXT,                 -- dad/kid
  screenshot TEXT,             -- base64
  created_at TEXT
);
```

### 索引

```sql
CREATE INDEX idx_tasks_project_id ON tasks(project_id);
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_design_docs_project_id ON design_docs(project_id);
CREATE INDEX idx_design_docs_section ON design_docs(section);
CREATE INDEX idx_iterations_project_id ON iterations(project_id);
CREATE INDEX idx_iterations_created_at ON iterations(created_at DESC);
```

---

## 数据模型（TypeScript）

```typescript
// 项目
interface Project {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  tasks?: Task[];
  designs?: DesignDoc[];
  blocks?: BlockState;
  sprites?: Sprite[];
  iterations?: Iteration[];
}

// 任务
interface Task {
  id: string;
  projectId: string;
  title: string;
  description?: string;
  status: 'plan' | 'develop' | 'test' | 'done';
  assignee?: 'dad' | 'kid';
  priority?: 'high' | 'medium' | 'low';
  sortOrder?: number;
  createdAt: string;
  updatedAt: string;
}

// 策划文档
interface DesignDoc {
  id: string;
  projectId: string;
  section: 'overview' | 'worldview' | 'characters' | 'rules' | 'levels' | 'knowledge';
  content: string;
  updatedAt: string;
}

// Blockly 状态
interface BlockState {
  id: string;
  projectId: string;
  workspaceXml: string;
  updatedAt: string;
}

// 精灵资源
interface Sprite {
  id: string;
  projectId: string;
  name: string;
  type: 'character' | 'obstacle' | 'background';
  config: {
    x: number;
    y: number;
    width: number;
    height: number;
    image?: string;
    properties?: Record<string, any>;
  };
}

// 迭代记录
interface Iteration {
  id: string;
  projectId: string;
  version?: string;
  changes: string;
  reason?: string;
  author?: 'dad' | 'kid';
  screenshot?: string;
  createdAt: string;
}
```

---

## 存储服务（Storage Service）

### sql.js 初始化

```typescript
import initSqlJs from 'sql.js';

class StorageService {
  private db: any;
  private initPromise: Promise<void>;

  constructor() {
    this.initPromise = this.init();
  }

  private async init() {
    // 加载 sql.js WASM 模块
    const SQL = await initSqlJs();
    this.db = new SQL.Database();

    // 尝试从 IndexedDB 加载数据库
    await this.loadFromIndexedDB();

    // 如果数据库不存在，初始化表结构
    if (!this.db.exec("SELECT name FROM sqlite_master WHERE type='table'").length) {
      this.createTables();
    }
  }

  private createTables() {
    const schema = `
      CREATE TABLE projects (...);
      CREATE TABLE tasks (...);
      CREATE TABLE design_docs (...);
      CREATE TABLE block_states (...);
      CREATE TABLE sprites (...);
      CREATE TABLE iterations (...);
    `;
    this.db.exec(schema);
  }

  private async loadFromIndexedDB() {
    // 从 IndexedDB 加载数据库文件
  }

  private async saveToIndexedDB() {
    // 将数据库保存到 IndexedDB
  }
}
```

### 核心方法

```typescript
class StorageService {
  // 项目 CRUD
  createProject(name: string): Project;
  getProjects(): Project[];
  getProject(id: string): Project | null;
  updateProject(id: string, data: Partial<Project>): void;
  deleteProject(id: string): void;

  // 任务 CRUD
  createTask(projectId: string, task: Omit<Task, 'id' | 'projectId' | 'createdAt' | 'updatedAt'>): Task;
  getTasks(projectId: string): Task[];
  updateTask(id: string, data: Partial<Task>): void;
  deleteTask(id: string): void;
  updateTaskStatus(id: string, status: Task['status']): void;

  // 策划文档 CRUD
  getDesignDocs(projectId: string): DesignDoc[];
  upsertDesignDoc(projectId: string, section: string, content: string): void;

  // Blockly 状态
  getBlockState(projectId: string): BlockState | null;
  saveBlockState(projectId: string, workspaceXml: string): void;

  // 精灵资源 CRUD
  getSprites(projectId: string): Sprite[];
  createSprite(projectId: string, sprite: Omit<Sprite, 'id' | 'projectId'>): Sprite;
  updateSprite(id: string, data: Partial<Sprite>): void;
  deleteSprite(id: string): void;

  // 迭代记录 CRUD
  getIterations(projectId: string): Iteration[];
  createIteration(projectId: string, iteration: Omit<Iteration, 'id' | 'projectId' | 'createdAt'>): Iteration;

  // 导出/导入
  exportDatabase(): Uint8Array; // SQLite 二进制文件
  exportProjectAsJson(projectId: string): string;
  importDatabase(data: Uint8Array): void;
  importProjectFromJson(json: string): void;
}
```

### 自动保存

所有写操作都会：

1. 执行 SQL 语句
2. 保存到 IndexedDB
3. 触发 React 重渲染（通过 Context API）

```typescript
// 示例：更新任务
updateTask(id: string, data: Partial<Task>) {
  const stmt = this.db.prepare(`
    UPDATE tasks
    SET title = ?, description = ?, status = ?, assignee = ?, priority = ?, updated_at = ?
    WHERE id = ?
  `);
  stmt.run([data.title, data.description, data.status, data.assignee, data.priority, new Date().toISOString(), id]);
  stmt.free();

  await this.saveToIndexedDB();
}
```

---

## 页面模块设计

### 1. 项目看板（Board）

**组件结构**：
```
BoardPage
├── BoardHeader
│   ├── ProjectSelector (切换项目)
│   └── CreateTaskButton
└── KanbanBoard
    ├── Column (plan/develop/test/done) × 4
    │   └── ColumnHeader
    │   └── TaskCard × N
    │       ├── TaskTitle
    │       ├── TaskDescription
    │       ├── TaskAssignee (dad/kid)
    │       ├── TaskPriority (high/medium/low)
    │       └── TaskActions (edit/delete)
```

**数据流**：
```
用户拖拽任务
  ↓
StorageService.updateTaskStatus(id, 'develop')
  ↓
执行 SQL UPDATE
  ↓
保存到 IndexedDB
  ↓
React Context 更新
  ↓
组件重渲染
```

### 2. 游戏策划（Design）

**组件结构**：
```
DesignPage
├── DesignSidebar
│   └── SectionNav (overview/worldview/...)
└── DesignEditor
    ├── SectionTitle
    ├── KnowledgeHint (知识点提示)
    └── MarkdownEditor
```

**数据流**：
```
用户编辑内容
  ↓
StorageService.upsertDesignDoc(projectId, section, content)
  ↓
执行 SQL INSERT OR REPLACE
  ↓
保存到 IndexedDB
```

### 3. 游戏工坊（Engine）

**组件结构**：
```
EnginePage
├── EngineHeader
│   ├── GamePreview (Canvas 2D)
│   └── BlocklyEditor
├── SpriteManager
└── EngineToolbar
    ├── PlayButton
    ├── StopButton
    └── SaveButton
```

**数据流**：
```
用户修改 Blockly 积木
  ↓
Blockly 工作区变更事件
  ↓
StorageService.saveBlockState(projectId, workspaceXml)
  ↓
执行 SQL INSERT OR REPLACE
  ↓
保存到 IndexedDB
```

### 4. 迭代记录（Iteration）

**组件结构**：
```
IterationPage
├── IterationHeader
│   ├── CreateButton
│   └── ExportButton
└── IterationTimeline
    └── IterationItem × N
        ├── VersionTag
        ├── ChangesText
        ├── ReasonText
        ├── AuthorTag
        ├── Screenshot
        └── Timestamp
```

---

## IndexedDB 集成

### IndexedDB 封装

```typescript
class IndexedDBService {
  private db: IDBDatabase | null = null;
  private readonly DB_NAME = 'game-workbench-db';
  private readonly STORE_NAME = 'sqlite-databases';

  async init() {
    return new Promise<void>((resolve, reject) => {
      const request = indexedDB.open(this.DB_NAME, 1);

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        if (!db.objectStoreNames.contains(this.STORE_NAME)) {
          db.createObjectStore(this.STORE_NAME);
        }
      };

      request.onsuccess = (event) => {
        this.db = (event.target as IDBOpenDBRequest).result;
        resolve();
      };

      request.onerror = () => reject(request.error);
    });
  }

  async save(key: string, data: Uint8Array) {
    return new Promise<void>((resolve, reject) => {
      const transaction = this.db!.transaction([this.STORE_NAME], 'readwrite');
      const store = transaction.objectStore(this.STORE_NAME);
      store.put(data, key);
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
    });
  }

  async load(key: string): Promise<Uint8Array | null> {
    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([this.STORE_NAME], 'readonly');
      const store = transaction.objectStore(this.STORE_NAME);
      const request = store.get(key);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);
    });
  }
}
```

---

## 工具函数（Utils）

### 1. 日期工具

```typescript
formatDate(date: string): string; // 2024-03-21
formatDateTime(date: string): string; // 2024-03-21 14:30
getRelativeTime(date: string): string; // 2小时前
```

### 2. 生成 ID

```typescript
generateId(): string; // UUID v4
```

### 3. 数据导出/导入

```typescript
exportDatabase(db: Database): Uint8Array; // SQLite 二进制文件
importDatabase(data: Uint8Array): Database;
exportProjectAsJson(projectId: string): string;
importProjectFromJson(json: string): void;
exportToMarkdown(project: Project): string;
```

### 4. Blockly 工具

```typescript
blocksToCode(xml: string): string; // Blockly XML 转 JavaScript
codeToBlocks(code: string): string; // JavaScript 转 Blockly XML（可选）
validateBlocks(xml: string): boolean; // 验证积木块配置
```

---

## 性能优化

### 前端优化

1. **React 优化**：
   - React.memo 避免不必要的重渲染
   - useMemo/useCallback 缓存计算结果和函数
   - 虚拟滚动（react-window）处理大量任务

2. **sql.js 优化**：
   - 懒加载 WASM 模块
   - 使用 prepared statements 避免重复编译 SQL
   - 批量操作使用事务

3. **IndexedDB 优化**：
   - 按需加载数据库（只加载当前项目）
   - 使用批量保存（防抖/节流）
   - 定期清理旧数据

4. **Canvas 优化**：
   - requestAnimationFrame 保持 60fps
   - 离屏 Canvas 预渲染静态精灵
   - 使用 object pool 减少垃圾回收

---

## 安全考虑

### 数据安全

1. **IndexedDB 安全**：
   - XSS 攻击可能读取数据
   - 使用 Content Security Policy (CSP)
   - 敏感数据加密（可选）

2. **SQL 注入防护**：
   - 使用 prepared statements（sql.js 自动支持）
   - 避免拼接 SQL 字符串

---

## 浏览器兼容性

### 支持的浏览器

| 浏览器 | 版本 | IndexedDB | WebAssembly | sql.js | Blockly |
|--------|------|-----------|-------------|--------|---------|
| Chrome | 90+ | ✅ | ✅ | ✅ | ✅ |
| Firefox | 88+ | ✅ | ✅ | ✅ | ✅ |
| Safari | 14+ | ✅ | ✅ | ✅ | ✅ |
| Edge | 90+ | ✅ | ✅ | ✅ | ✅ |
| IE | - | ❌ | ❌ | ❌ | ❌ |

### WASM 加载

sql.js 需要加载 WASM 文件（sql-wasm.wasm），需要正确配置 Vite：

```typescript
// vite.config.ts
export default defineConfig({
  assetsInclude: ['**/*.wasm'],
  server: {
    fs: {
      allow: ['..'] // 允许访问 sql.js 的 WASM 文件
    }
  }
});
```

---

## 部署架构

### 静态部署

```
用户浏览器
    ↓
CDN / 静态服务器
    ↓
game-workbench/dist
    ├── index.html
    ├── assets/
    │   ├── index-xxx.js
    │   ├── sql-wasm.wasm (关键文件)
    │   └── index-xxx.css
    └── favicon.ico
```

### 特点

- **无服务器**：纯静态文件，不需要后端
- **CDN 友好**：所有资源都可以缓存
- **数据存储**：IndexedDB（浏览器本地）
- **成本低**：GitHub Pages、Vercel、Netlify 免费部署
- **离线可用**：使用 Service Worker 实现离线功能（可选）

### sql.wasm 文件部署

sql.js 需要加载 `sql-wasm.wasm` 文件，需要：

1. 将 `sql-wasm.wasm` 复制到 `public/` 目录
2. 初始化时指定路径：

```typescript
const SQL = await initSqlJs({
  locateFile: (file) => `/sql-wasm.wasm`
});
```
