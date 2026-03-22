# 安装与部署指南

## 环境要求

### 必需软件

| 软件 | 版本要求 | 检查命令 |
|------|---------|---------|
| Node.js | 18.x 或更高 | `node --version` |
| pnpm | 8.x 或更高 | `pnpm --version` |

### 推荐软件

- VS Code + Volar（前端开发）

---

## 步骤 1：安装 Node.js 和 pnpm

### 安装 Node.js

访问 [nodejs.org](https://nodejs.org/) 下载并安装 LTS 版本。

或使用 nvm（Node Version Manager）：
```bash
# Windows (使用 nvm-windows)
nvm install 18
nvm use 18

# macOS/Linux
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 18
nvm use 18
```

### 安装 pnpm

```bash
npm install -g pnpm
```

验证安装：
```bash
node --version  # 应该显示 v18.x.x 或更高
pnpm --version   # 应该显示 8.x.x 或更高
```

---

## 步骤 2：安装依赖

```bash
cd game-workbench
pnpm install
```

这会自动安装所有依赖，包括：
- React, Vite, TypeScript
- Tailwind CSS, shadcn/ui
- Blockly, Canvas 相关库
- **sql.js**（SQLite WebAssembly 版本）

---

## 步骤 3：启动开发服务器

```bash
pnpm dev
```

访问：http://localhost:5173

**就这么简单！** 不需要安装数据库，不需要配置后端。

---

## 数据存储

### SQLite + IndexedDB

使用 **sql.js**（SQLite 的 WebAssembly 版本）将 SQLite 数据库运行在浏览器中：

- **数据库位置**：IndexedDB（浏览器持久化存储）
- **数据库文件**：自动创建的 SQLite 数据库文件
- **容量限制**：几百 MB（远超 LocalStorage 的 5-10MB）
- **数据可靠性**：不会因为清除浏览器缓存而丢失（除非清除 IndexedDB）

### 查看数据库数据

**方式一：浏览器开发者工具**

1. 打开浏览器开发者工具（F12）
2. 切换到 "Application" 标签
3. 左侧找到 "IndexedDB"
4. 展开 "game-workbench-db" → "sqlite-databases"
5. 可以看到数据库文件（Uint8Array）

**方式二：导出数据库文件**

在应用中点击"导出数据库"按钮，下载 `.db` 文件，然后用 SQLite 客户端打开：
- DB Browser for SQLite（免费）
- SQLiteStudio（免费）
- DBeaver（免费）

### 导出/导入数据

为了避免数据丢失，建议定期导出项目数据：

1. **导出数据库文件**：下载 `.db` 文件（完整 SQLite 数据库）
2. **导出项目 JSON**：下载单个项目的 JSON 文件
3. **导入数据**：选择导出的文件恢复数据

### 清空数据

如果需要重新开始：

**方式一：在应用中**
- 点击"清空所有数据"按钮（如果有）

**方式二：浏览器开发者工具**
1. 打开浏览器开发者工具（F12）
2. 切换到 "Application" 标签
3. 左侧找到 "IndexedDB"
4. 右键 "game-workbench-db" → "Delete database"
5. 刷新页面

---

## 部署到生产环境

### 方式一：静态部署（推荐）

构建生产版本：

```bash
pnpm build
```

构建产物在 `client/dist` 目录，包含：
- `index.html`
- `assets/`（CSS、JS 文件）
- **sql-wasm.wasm**（SQLite WebAssembly 文件，关键！）

**重要**：确保 `sql-wasm.wasm` 文件被正确部署，否则应用无法初始化 SQLite。

**GitHub Pages**

1. 在 `package.json` 添加：
   ```json
   "homepage": "https://yourusername.github.io/game-workbench"
   ```
2. 推送到 GitHub
3. 在仓库设置中开启 GitHub Pages
4. 选择 `gh-pages` 分支

**Vercel**

1. 连接 GitHub 仓库
2. 自动部署
3. 确保 `sql-wasm.wasm` 被正确包含
4. 访问 https://yourproject.vercel.app

**Netlify**

1. 拖拽 `client/dist` 目录到 Netlify
2. 自动部署

**Nginx/Apache**

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        root /path/to/client/dist;
        try_files $uri $uri/ /index.html;
    }

    # 确保 .wasm 文件正确返回 MIME 类型
    location ~ \.wasm$ {
        root /path/to/client/dist;
        add_header Content-Type application/wasm;
    }
}
```

### 方式二：本地打包

打包为可执行文件（使用 Electron，可选）：

```bash
pnpm add -D electron electron-builder
# 添加 Electron 配置和启动脚本
```

---

## 常见问题

### 1. sql.js WASM 加载失败

**错误信息**：`Failed to load sql-wasm.wasm`

**解决方法**：

确保 `sql-wasm.wasm` 文件在正确的位置：

1. 检查 `public/` 目录是否有 `sql-wasm.wasm`
2. 检查 `vite.config.ts` 配置：

```typescript
export default defineConfig({
  assetsInclude: ['**/*.wasm'],
  server: {
    fs: {
      allow: ['..'] // 允许访问 sql.js 的 WASM 文件
    }
  }
});
```

3. 初始化时指定路径：

```typescript
const SQL = await initSqlJs({
  locateFile: (file) => `/sql-wasm.wasm`
});
```

### 2. IndexedDB 数据丢失

**原因**：
- 清除了浏览器的 IndexedDB
- 使用了隐私模式
- 用户手动删除了 IndexedDB

**解决方法**：
- 定期导出数据库文件（.db）
- 不要清除浏览器的 IndexedDB
- 使用正常模式（非隐私模式）

### 3. 端口被占用

**错误信息**：`Error: Port 5173 is in use`

**解决方法**：

修改 `client/vite.config.ts`：
```typescript
export default defineConfig({
  server: {
    port: 3000, // 改为其他端口
  }
})
```

### 4. pnpm 安装失败

**解决方法**：
```bash
# 清理缓存
pnpm store prune

# 重新安装
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### 5. SQLite 性能问题

**原因**：大量数据时，sql.js 可能较慢

**解决方法**：
1. 使用 prepared statements（代码已实现）
2. 使用事务批量操作
3. 按需加载数据（只加载当前项目）
4. 考虑分页加载（大量任务/迭代记录）

---

## 卸载

### 停止服务

```bash
# Ctrl + C
```

### 清除数据

**方式一：在应用中**
- 点击"清空所有数据"按钮

**方式二：浏览器开发者工具**
1. 打开浏览器开发者工具（F12）
2. 切换到 "Application" 标签
3. 左侧找到 "IndexedDB"
4. 右键 "game-workbench-db" → "Delete database"

### 删除项目文件

```bash
rm -rf game-workbench
```

---

## 浏览器兼容性

### 支持的浏览器

| 浏览器 | 版本要求 | IndexedDB | WebAssembly | sql.js |
|--------|---------|-----------|-------------|--------|
| Chrome | 90+ | ✅ | ✅ | ✅ |
| Firefox | 88+ | ✅ | ✅ | ✅ |
| Safari | 14+ | ✅ | ✅ | ✅ |
| Edge | 90+ | ✅ | ✅ | ✅ |
| IE | - | ❌ | ❌ | ❌ |

### 不支持的浏览器

- Internet Explorer（不支持 WebAssembly 和 IndexedDB）
- 旧版浏览器（Chrome < 90, Firefox < 88, Safari < 14）

---

## 性能优化建议

1. **减少数据库大小**：
   - 不要在数据库中存储大文件（如高清图片）
   - 图片使用外部存储或压缩后存储

2. **按需加载**：
   - 只加载当前项目的数据
   - 使用分页加载（大量任务/迭代记录）

3. **定期清理**：
   - 删除不需要的项目
   - 定期导出备份

4. **使用事务**：
   - 批量操作时使用事务（已实现）

5. **Prepared Statements**：
   - 使用 prepared statements 避免重复编译 SQL（已实现）
