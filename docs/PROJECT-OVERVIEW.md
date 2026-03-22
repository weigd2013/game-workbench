# 项目概览

## 当前项目结构

```
game-workbench/
├── 📄 README.md                 # 项目说明 - 必读！
├── 📄 INSTALL.md               # 安装部署指南
├── 📄 package.json             # 项目配置
│
├── 📂 client/                  # React 前端应用
│   └── 📄 package.json         # 前端依赖（React + Vite + sql.js）
│
├── 📂 docs/                    # 项目文档
│   ├── 📄 PROJECT-OVERVIEW.md  # 项目概览（本文件）
│   ├── 📄 architecture.md      # 技术架构文档
│   └── 📄 knowledge-points.md  # 知识点融入指南
│
└── 📂 server/                  # 已移除（不再使用后端）
```

---

## 文档索引

### 核心文档

| 文档 | 说明 | 目标读者 |
|------|------|---------|
| **README.md** | 项目概述、快速开始、模块介绍 | 所有人 |
| **INSTALL.md** | 详细的安装和部署步骤 | 开发者 |

### 技术文档

| 文档 | 说明 | 目标读者 |
|------|------|---------|
| **architecture.md** | 技术架构、数据模型、页面设计 | 技术人员 |

### 教育文档

| 文档 | 说明 | 目标读者 |
|------|------|---------|
| **knowledge-points.md** | 如何将语数英理化知识融入游戏开发 | 家长、孩子 |

---

## 技术方案：SQLite + sql.js

### 为什么选 SQLite？

| 对比项 | LocalStorage | MySQL | **SQLite (sql.js)** |
|--------|-------------|-------|---------------------|
| 安装成本 | 零 | 高（需装服务） | **零** |
| 配置复杂度 | 零 | 高（需配置连接） | **低** |
| 数据容量 | 5-10MB | 无限 | **几百 MB** |
| 数据可靠性 | 低（清缓存丢失） | 高 | **高** |
| 是否需要后端 | 否 | 是 | **否** |
| 查询能力 | 无（JSON 查询） | 强 | **强（完整 SQL）** |

### 架构

```
React SPA (Vite)
         ↓
   sql.js (SQLite WebAssembly)
         ↓
   IndexedDB (浏览器持久化)
```

**特点**：
- 纯前端应用，零后端依赖
- 完整的 SQLite 数据库能力（支持复杂 SQL 查询）
- 数据存储在 IndexedDB 中，可靠且持久

---

## 数据库表结构（SQLite）

### 核心实体关系

```
Project (1) ──┬─> (N) Task (看板任务)
              ├─> (N) DesignDoc (策划文档)
              ├─> (N) BlockState (Blockly 状态)
              ├─> (N) Sprite (精灵资源)
              └─> (N) Iteration (迭代记录)
```

### 表说明

| 表名 | 用途 | 关键字段 |
|------|------|---------|
| projects | 游戏项目 | id, name, createdAt, updatedAt |
| tasks | 看板任务 | projectId, title, status (plan/develop/test/done), assignee (dad/kid) |
| design_docs | 策划文档 | projectId, section (overview/worldview/...), content |
| block_states | Blockly 编程状态 | projectId, workspaceXml |
| sprites | 游戏精灵资源 | projectId, name, type, config (JSON) |
| iterations | 迭代记录 | projectId, version, changes, reason, author (dad/kid), screenshot (base64) |

---

## 技术栈总结

### 前端

| 技术 | 版本 | 用途 |
|------|------|------|
| React | 18.3.1 | UI 框架 |
| Vite | 5.4.8 | 构建工具 |
| TypeScript | 5.6.2 | 类型安全 |
| Tailwind CSS | 3.4.13 | 样式框架 |
| shadcn/ui | - | UI 组件库 |
| Blockly | 11.2.0 | 图形化编程 |
| **sql.js** | - | **SQLite WebAssembly 版本** |
| IndexedDB | - | **浏览器持久化存储** |

### 数据库

| 技术 | 版本 | 用途 |
|------|------|------|
| **SQLite** | - | **完整的关系型数据库** |
| **sql.js** | - | **SQLite 的 WebAssembly 实现** |
| **IndexedDB** | - | **浏览器本地存储** |

---

## 快速命令参考

### 安装依赖
```bash
cd game-workbench
pnpm install
```

### 启动开发服务器
```bash
pnpm dev
```

访问：http://localhost:5173

**就这么简单！** 不需要安装数据库，不需要配置后端。

### 构建生产版本
```bash
pnpm build
```

### 查看数据库数据

**方式一：浏览器开发者工具**
1. 按 F12 打开开发者工具
2. 切换到 "Application" 标签
3. 左侧找到 "IndexedDB" → "game-workbench-db" → "sqlite-databases"

**方式二：导出数据库文件**
1. 在应用中点击"导出数据库"
2. 下载 `.db` 文件
3. 用 SQLite 客户端打开（DB Browser for SQLite 等）

---

## 下一步开发计划

当前项目已完成**骨架搭建和文档编写**，接下来需要：

- [ ] 初始化前端项目（Vite + React + TypeScript + sql.js）
- [ ] 实现数据存储服务（sql.js + IndexedDB）
- [ ] 实现项目看板模块
- [ ] 实现游戏策划模块
- [ ] 实现游戏工坊（Blockly + Canvas）
- [ ] 实现迭代记录模块
- [ ] 集成测试 + 教程引导

---

## 数据导出/导入

### 支持的导出格式

1. **SQLite 数据库文件**（`.db`）：
   - 完整的数据库备份
   - 可以用 SQLite 客户端查看和编辑

2. **项目 JSON 文件**：
   - 单个项目的 JSON 格式
   - 方便分享和迁移

3. **Markdown 文档**：
   - 将项目导出为 Markdown 文档
   - 方便记录和归档

---

## 联系与反馈

- **作者**：天龙山
- **项目目标**：跟五年级儿子一起做游戏，在项目中锻炼全面能力
- **核心理念**：教育 = 知识 × 思维 × 习惯
- **技术方案**：纯前端应用，使用 SQLite (sql.js) 作为数据库
