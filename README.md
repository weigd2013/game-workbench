# 父子游戏开发工作台

## 项目概述

这是一个让天龙山和五年级儿子一起做游戏的 Web 应用。不是教编程，而是体验完整的产品开发流程，在项目中锻炼孩子的全面能力（策划、设计、开发、测试、迭代）。

## 核心理念

**教育 = 知识 × 思维 × 习惯**

- **知识**：语数英理化知识自然融入游戏开发各环节
- **思维**：解决问题、逻辑推理、批判性思维
- **习惯**：规划、迭代、坚持、协作

## 技术架构

```
前端（React + Vite + Tailwind + shadcn/ui）
         ↓
   SQLite（浏览器内嵌数据库）
```

**特点**：纯前端应用，使用 SQLite 浏览器版（sql.js），数据存储在 IndexedDB 中，可靠且无需安装数据库服务。

## 项目结构

```
game-workbench/
├── client/                # React 前端
│   ├── src/
│   │   ├── components/    # 通用组件
│   │   ├── pages/         # 页面模块
│   │   │   ├── Board/     # 项目看板
│   │   │   ├── Design/    # 游戏策划
│   │   │   ├── Engine/    # 游戏工坊（Blockly + Canvas）
│   │   │   └── Iteration/ # 迭代记录
│   │   ├── services/      # 数据持久化服务（SQLite）
│   │   ├── types/         # TypeScript 类型
│   │   └── utils/         # 工具函数
│   ├── package.json
│   └── vite.config.ts
├── docs/                  # 项目文档
│   ├── plan.md            # 详细开发计划
│   ├── knowledge-points.md # 知识点融入指南
│   ├── architecture.md    # 技术架构文档
│   └── PROJECT-OVERVIEW.md # 项目概览
└── package.json           # 项目配置
```

## 快速开始

### 前置要求

- Node.js 18+
- pnpm 8+

### 安装步骤

1. **进入项目目录**
   ```bash
   cd game-workbench
   ```

2. **安装依赖**
   ```bash
   pnpm install
   ```

3. **启动开发服务器**
   ```bash
   pnpm dev
   ```

   访问：http://localhost:5173

**就这么简单！** 不需要安装数据库，不需要配置后端。

## 核心模块

### 1. 项目看板 📋

- 四列看板：策划 / 设计 / 开发 / 测试
- 任务卡片：标题、描述、负责人、优先级
- 拖拽排序、状态流转
- SQLite 自动保存
- **能力锻炼**：项目拆解、优先级判断、团队协作

### 2. 游戏策划 🎮

结构化模板：
- 概述（游戏核心玩法、目标用户）
- 世界观（背景故事、游戏场景）
- 角色（主角、NPC、敌人设定）
- 规则（游戏机制、胜利条件）
- 关卡设计（关卡布局、难度曲线）
- **知识融入**：语数英理化知识点提示

**能力锻炼**：
- 语文：故事创作、文案写作
- 数学：概率设计、数值平衡
- 逻辑思维：规则自洽性

### 3. 游戏工坊 🔧

- **Blockly 积木编程**：Google Blockly 可视化块编程
- **Canvas 2D 运行时**：实时预览游戏效果
- **自定义积木块**：控制角色移动、碰撞检测、分数计算
- **精灵资源管理**：上传/管理游戏素材
- SQLite 自动保存 Blockly 状态

**能力锻炼**：
- 编程思维：条件判断、循环、变量
- 数学：坐标计算、角度、速度公式
- 迭代能力：调试、优化

### 4. 迭代记录 📝

- 时间线形式记录每次迭代
- 记录：版本号、改了什么、为什么改、作者
- 关联任务、截图保存
- SQLite 自动保存
- **能力锻炼**：反思能力、持续改进习惯

## 数据存储

### SQLite + sql.js

使用 **sql.js**（SQLite 的 WebAssembly 版本）将 SQLite 数据库运行在浏览器中：

- **存储位置**：IndexedDB（浏览器持久化存储）
- **数据格式**：SQLite 数据库文件
- **容量限制**：几百 MB（远超 LocalStorage 的 5-10MB）
- **数据可靠性**：不会因为清除浏览器缓存而丢失

### 数据库表结构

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
  project_id TEXT REFERENCES projects(id),
  title TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'plan',
  assignee TEXT,
  priority TEXT,
  sort_order INTEGER,
  created_at TEXT,
  updated_at TEXT
);

-- 策划文档表
CREATE TABLE design_docs (
  id TEXT PRIMARY KEY,
  project_id TEXT REFERENCES projects(id),
  section TEXT NOT NULL,
  content TEXT,
  updated_at TEXT
);

-- Blockly 积木状态表
CREATE TABLE block_states (
  id TEXT PRIMARY KEY,
  project_id TEXT REFERENCES projects(id),
  workspace_xml TEXT NOT NULL,
  updated_at TEXT
);

-- 精灵资源表
CREATE TABLE sprites (
  id TEXT PRIMARY KEY,
  project_id TEXT REFERENCES projects(id),
  name TEXT NOT NULL,
  type TEXT,
  config TEXT
);

-- 迭代记录表
CREATE TABLE iterations (
  id TEXT PRIMARY KEY,
  project_id TEXT REFERENCES projects(id),
  version TEXT,
  changes TEXT NOT NULL,
  reason TEXT,
  author TEXT,
  screenshot TEXT,
  created_at TEXT
);
```

### 导出/导入功能

- 支持导出数据库文件（.db）
- 支持导出项目数据为 JSON 文件
- 支持从 JSON 文件导入项目数据
- 方便备份和迁移

## 知识点融入示例

### 语文
- 游戏剧情设计、角色对话、规则文档

### 数学
- 坐标系（角色位置）、概率（掉宝率）、比例（地图缩放）

### 英语
- 如果做英文游戏，角色名、UI 文本

### 科学/物理
- 重力模拟、碰撞检测、速度计算

## 开发进度

- [x] 初始化项目骨架
- [ ] 实现项目看板
- [ ] 实现游戏策划
- [ ] 实现游戏工坊（Blockly + Canvas）
- [ ] 实现迭代记录
- [ ] 集成测试 + 教程引导

## 作者

天龙山 - 20 年研发经验，架构师背景，正在探索 AI + 教育方向

## License

MIT
