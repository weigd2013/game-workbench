# 游戏策划模块 - UI 设计规范文档

> 版本：v2.0  
> 日期：2026-03-23  
> 设计师：天龙山的大师兄  
> 项目：GameBench - 游戏策划模块

---

## 📋 文档概览

本文档定义了 GameBench 游戏策划模块的完整设计系统，包括设计令牌、组件规范、布局准则和交互模式。所有界面实现必须遵循本规范，以确保视觉一致性和用户体验的连贯性。

### 核心设计原则

1. **降低认知负荷** — 每个页面只做一件事，避免信息过载
2. **即时反馈** — 操作后立即看到结果，不需要等待
3. **渐进引导** — 新手有提示，熟练后可关闭
4. **游戏化反馈** — 用动画、音效、徽章激励完成

---

## 🎨 设计令牌系统

### 色彩系统

#### 主色系（Primary）

| 令牌名 | 十六进制值 | RGB 值 | 用途 |
|--------|-----------|--------|------|
| `--color-primary-100` | `#F0EEFF` | `240, 238, 255` | 主色背景、高亮区域 |
| `--color-primary-200` | `#E1DEFF` | `225, 222, 255` | 悬停状态背景 |
| `--color-primary-500` | `#6C5CE7` | `108, 92, 231` | **主品牌色**，按钮、链接、高亮 |
| `--color-primary-600` | `#5B4ED6` | `91, 78, 214` | 按钮悬停态 |
| `--color-primary-700` | `#4A3FC5` | `74, 63, 197` | 按钮激活态 |
| `--color-primary-900` | `#2D2673` | `45, 38, 115` | 深色文字（谨慎使用） |

**使用准则：**
- 主按钮使用 `--color-primary-500` 背景
- 悬停状态使用 `--color-primary-600`
- 高亮背景使用 `--color-primary-100`
- 文字高亮使用 `--color-primary-500`

#### 辅助色系（Secondary）

| 令牌名 | 十六进制值 | 用途 |
|--------|-----------|------|
| `--color-secondary-100` | `#F8F9FE` | 页面背景 |
| `--color-secondary-200` | `#E8E8F0` | 分割线、边框 |
| `--color-secondary-500` | `#636E72` | 次要文字 |
| `--color-secondary-700` | `#2D3436` | 主要文字 |

#### 语义色系（Semantic）

| 令牌名 | 十六进制值 | 浅色背景 | 用途 |
|--------|-----------|----------|------|
| `--color-success` | `#00B894` | `#E8F8F5` | 成功、完成、正向操作 |
| `--color-warning` | `#FDCB6E` | `#FFF9E6` | 警告、提示、知识点卡片 |
| `--color-error` | `#E17055` | `#FFE8E8` | 错误、删除、危险操作 |
| `--color-info` | `#74B9FF` | `#E8F4FD` | 信息、帮助、链接 |

#### 色彩对比度标准

**WCAG AA 合规：**
- 正常文本（< 18px）：对比度 ≥ 4.5:1
- 大文本（≥ 18px）：对比度 ≥ 3:1
- 图标和图形元素：对比度 ≥ 3:1

**推荐组合：**
```
✓ --color-secondary-700 (#2D3436) on white = 12.6:1
✓ --color-secondary-500 (#636E72) on white = 5.0:1
✓ --color-primary-500 (#6C5CE7) on white = 4.5:1
✓ white on --color-primary-500 = 4.5:1
```

---

### 字体系统

#### 字体家族

```css
--font-family-primary: 'Poppins', -apple-system, BlinkMacSystemFont, sans-serif;
--font-family-secondary: 'JetBrains Mono', monospace; /* 代码、公式 */
```

#### 字体比例（Modular Scale 1.25）

| 令牌名 | 大小 | 行高 | 字重 | 用途 |
|--------|------|------|------|------|
| `--font-size-xs` | 11px | 1.5 | 400-700 | 标签、角标 |
| `--font-size-sm` | 13px | 1.5 | 400-600 | 辅助文字、说明 |
| `--font-size-base` | 14px | 1.6 | 400-500 | 正文内容 |
| `--font-size-lg` | 16px | 1.5 | 500-600 | 导航、按钮 |
| `--font-size-xl` | 18px | 1.4 | 600 | 小标题 |
| `--font-size-2xl` | 20px | 1.4 | 600 | 二级标题 |
| `--font-size-3xl` | 22px | 1.3 | 700 | 一级标题（页面标题） |
| `--font-size-4xl` | 28px | 1.2 | 700 | 大标题（游戏名称） |

#### 字重使用规范

- **400 (Regular)**: 正文内容
- **500 (Medium)**: 按钮文字、导航项
- **600 (Semi-Bold)**: 小标题、标签
- **700 (Bold)**: 大标题、强调文字

---

### 间距系统

基于 **8px 基准网格**，所有间距必须是 4 的倍数。

| 令牌名 | 值 | 用途 |
|--------|-----|------|
| `--space-1` | 4px | 最小间距、图标间距 |
| `--space-2` | 8px | 紧凑间距、内联元素 |
| `--space-3` | 12px | 标准间距、组件内间距 |
| `--space-4` | 16px | 舒适间距、卡片内边距 |
| `--space-6` | 24px | 区块间距、段落间距 |
| `--space-8` | 32px | 大区块间距 |
| `--space-12` | 48px | 页面级间距 |

**使用准则：**
- 组件内部：`--space-2` 或 `--space-3`
- 组件之间：`--space-4` 或 `--space-6`
- 区块之间：`--space-8` 或 `--space-12`
- 页面边距：`--space-6` 或 `--space-8`

---

### 圆角系统

| 令牌名 | 值 | 用途 |
|--------|-----|------|
| `--radius-sm` | 6px | 小元素、输入框 |
| `--radius-md` | 8px | 按钮、标签 |
| `--radius-lg` | 12px | 卡片、弹窗 |
| `--radius-xl` | 16px | 大卡片、容器 |
| `--radius-full` | 9999px | 圆形元素、徽章 |

---

### 阴影系统

| 令牌名 | 值 | 用途 |
|--------|-----|------|
| `--shadow-sm` | `0 1px 3px rgba(0,0,0,0.06)` | 微妙提升、卡片悬停 |
| `--shadow-md` | `0 4px 12px rgba(0,0,0,0.08)` | 标准提升、下拉菜单 |
| `--shadow-lg` | `0 8px 32px rgba(0,0,0,0.12)` | 高提升、模态框 |
| `--shadow-glow` | `0 0 0 3px rgba(108,92,231,0.1)` | 聚焦环 |

---

### 过渡系统

| 令牌名 | 时长 | 缓动函数 | 用途 |
|--------|------|----------|------|
| `--transition-fast` | 150ms | ease | 快速响应（悬停、点击） |
| `--transition-normal` | 300ms | ease | 标准动画（展开、收起） |
| `--transition-slow` | 500ms | ease | 慢速动画（页面过渡） |

---

## 🧱 组件规范

### 1. 按钮组件

#### 主按钮（Primary Button）

```html
<button class="btn btn-primary">
  <i class="ri-icon"></i>
  <span>按钮文字</span>
</button>
```

**样式规范：**
- 背景：`linear-gradient(135deg, --color-primary-500, #A29BFE)`
- 文字：white, `--font-size-sm`, weight 500
- 内边距：`--space-2 --space-4`
- 圆角：`--radius-md`
- 阴影：`--shadow-md` + `0 2px 8px rgba(108,92,231,0.3)`

**状态：**
- **Hover**: `transform: translateY(-1px)`, 阴影加深
- **Active**: `transform: translateY(0)`
- **Disabled**: `opacity: 0.6`, `cursor: not-allowed`

#### 幽灵按钮（Ghost Button）

```html
<button class="btn btn-ghost">取消</button>
```

**样式规范：**
- 背景：`--color-secondary-100`
- 文字：`--color-secondary-500`
- Hover 背景：`--color-secondary-200`

---

### 2. 输入框组件

```html
<input type="text" class="form-input" placeholder="请输入..." />
<textarea class="form-input" rows="3"></textarea>
```

**样式规范：**
- 边框：`1px solid --color-secondary-200`
- 内边距：`--space-2 --space-3`
- 圆角：`--radius-md`
- 字体：`--font-size-base`, inherit font-family

**状态：**
- **Focus**: 
  - 边框色：`--color-primary-500`
  - 外环：`--shadow-glow`
  - 无 outline
- **Error**: 边框色 `--color-error`
- **Disabled**: 背景 `--color-secondary-100`, opacity 0.6

---

### 3. 卡片组件

#### 角色卡片（Character Card）

**设计要点：**
- 支持原地展开编辑，无需跳转
- 展开时有平滑动画
- 编辑状态有明确视觉区分

**结构：**

```html
<div class="character-card" id="character-1">
  <!-- 头部 - 始终可见 -->
  <div class="character-card-header">
    <div class="character-avatar">🚀</div>
    <div class="character-name">角色名称</div>
    <span class="character-type">主角</span>
    <div class="edit-hint">点击编辑</div>
  </div>
  
  <!-- 编辑表单 - 点击展开 -->
  <div class="character-card-body">
    <div class="character-edit-form">
      <div class="form-group">
        <label class="form-label">外观</label>
        <textarea class="form-input"></textarea>
      </div>
      <!-- 更多字段... -->
      <div class="form-actions">
        <button class="form-btn form-btn-save">保存</button>
        <button class="form-btn form-btn-cancel">取消</button>
      </div>
    </div>
  </div>
</div>
```

**样式规范：**
- 边框：`2px solid --color-secondary-200`
- 圆角：`--radius-xl`
- Hover 边框色：`#A29BFE`
- 编辑态边框色：`--color-primary-500`
- 展开动画：`expandDown` 300ms

**交互逻辑：**
1. 点击头部 → 展开编辑表单
2. 点击其他卡片 → 自动收起当前卡片
3. 点击保存 → 收起卡片，显示 Toast
4. 点击取消 → 收起卡片，放弃更改

---

### 4. 知识融入卡片

#### 设计要点

**智能触发机制：**
1. 检测到用户停顿 5 秒
2. 检测到相关关键词（如"概率""描写"）
3. 用户主动点击浮动面板查看

**触发流程：**

```
用户进入板块 → 开始计时 → 5秒后显示知识卡片
               ↓
        输入关键词 → 立即显示相关卡片
               ↓
        点击面板 → 手动查看
```

**结构：**

```html
<div class="knowledge-tip" id="section-tip">
  <div class="knowledge-tip-header">
    <i class="ri-lightbulb-flash-line"></i>
    这个环节可以想想
  </div>
  <div class="knowledge-tip-body">
    <div class="knowledge-tip-content">
      <strong>语文 · 叙事结构</strong><br>
      提示内容...
      <span class="knowledge-tip-formula">公式</span>
    </div>
    <div class="knowledge-tip-actions">
      <button class="tip-btn-accept">我知道了！已记录</button>
      <button class="tip-btn-dismiss">跳过，以后再想</button>
    </div>
  </div>
</div>
```

**样式规范：**
- 背景：`linear-gradient(135deg, --color-warning-light, #FFF3CD)`
- 边框：`1px solid #FFEaa7`
- 圆角：`--radius-lg`
- 出现动画：`tipFadeIn` 500ms

**配色（按学科）：**
- 数学：蓝色系（`--color-info-light`）
- 语文：红色系（`#FDE8E8`）
- 科学：绿色系（`--color-success-light`）
- 英语：紫色系（`#F5E6FF`）

---

### 5. 白板组件

#### 设计要点

**左侧拖拽面板：**
- 元素以图标+文字标签呈现，语义清晰
- 支持拖拽到画布任意位置
- 符合五年级孩子的认知习惯

**画布元素类型：**

| 元素类型 | 图标 | 颜色 | 用途 |
|---------|------|------|------|
| 起点 | 🚩 | 绿色 `--color-success` | 关卡起始位置 |
| 终点 | 🏁 | 红色 `--color-error` | 关卡目标位置 |
| 陨石 | 🪨 | 灰色 `--color-secondary-500` | 障碍物 |
| 水晶 | 💎 | 黄色 `--color-warning` | 收集道具 |
| 护盾 | 🛡️ | 蓝色 `--color-info` | 能力道具 |
| 敌人 | 👾 | 红色 `--color-error` | 危险元素 |

**结构：**

```html
<div class="whiteboard-container">
  <!-- 左侧元素面板 -->
  <div class="whiteboard-elements-panel">
    <div class="elements-panel-title">拖拽元素</div>
    <div class="element-item" draggable="true" data-type="start">
      <div class="element-icon start">🚩</div>
      <span class="element-label">起点</span>
    </div>
    <!-- 更多元素... -->
  </div>
  
  <!-- 白板主区域 -->
  <div class="whiteboard-main">
    <div class="whiteboard-toolbar">
      <!-- 工具按钮 -->
    </div>
    <div class="whiteboard-canvas-area">
      <!-- 画布元素 -->
    </div>
  </div>
</div>
```

**交互规范：**
- 拖拽元素到画布：创建新元素实例
- 点击画布元素：选中，显示编辑面板
- 拖拽画布元素：移动位置
- 按 ESC：退出全屏模式

**全屏模式：**
- 点击全屏按钮 → 白板覆盖整个屏幕
- 再次点击或按 ESC → 退出全屏
- 全屏时保持所有功能可用

---

### 6. 进度条组件

```html
<div class="progress-bar-wrapper">
  <span class="progress-label">策划进度</span>
  <div class="progress-track">
    <div class="progress-fill" style="width: 33%"></div>
  </div>
  <span class="progress-percent">33%</span>
  
  <div class="progress-sections">
    <div class="progress-dot done"></div>
    <div class="progress-dot done"></div>
    <div class="progress-dot active"></div>
    <div class="progress-dot"></div>
    <div class="progress-dot"></div>
    <div class="progress-dot"></div>
  </div>
  
  <div class="save-status">
    <i class="ri-checkbox-circle-line"></i>
    <span>已自动保存 12:19</span>
  </div>
</div>
```

**样式规范：**
- 轨道高度：8px
- 圆角：`--radius-full`
- 渐变填充：`linear-gradient(90deg, --color-primary-500, --color-success)`
- 进度点大小：10px
- 已完成：绿色实心 + 发光
- 当前：紫色边框 + 脉冲动画
- 未完成：灰色空心

**保存状态：**
- 显示：绿色背景卡片
- 内容：✓ 图标 + "已自动保存 HH:MM"
- 每次自动保存后更新时间戳

---

### 7. 占位符块（Placeholder Block）

**设计要点：**
- 空白块默认显示快捷选项，提高功能可见性
- 避免纯文字提示，让孩子一眼知道能做什么

```html
<div class="block-placeholder">
  <div class="block-placeholder-content">
    <div class="placeholder-label">继续添加内容，或选择快捷操作：</div>
    <div class="quick-actions">
      <button class="quick-action-btn">
        <i class="ri-heading"></i>
        <span>标题</span>
      </button>
      <button class="quick-action-btn">
        <i class="ri-list-check"></i>
        <span>列表</span>
      </button>
      <button class="quick-action-btn">
        <i class="ri-user-star-line"></i>
        <span>角色卡片</span>
      </button>
      <!-- 更多选项... -->
    </div>
  </div>
</div>
```

**样式规范：**
- 背景：white
- 边框：`2px dashed --color-secondary-200`
- Hover 边框色：`--color-primary-500`
- Hover 背景：`--color-primary-100`
- 内边距：`--space-4`

---

## 📐 布局准则

### 响应式断点

| 断点名称 | 范围 | 容器宽度 | 侧边栏宽度 |
|---------|------|----------|-----------|
| Mobile | < 640px | 100% | 隐藏（抽屉式） |
| Tablet | 640px - 1023px | 100% | 240px 或收起 |
| Desktop | 1024px - 1279px | 100% | 240px 固定 |
| Large Desktop | ≥ 1280px | 1280px max | 240px 固定 |

### 页面布局结构

```
┌─────────────────────────────────────────────┐
│  顶部导航（56px）                              │
├─────────────────────────────────────────────┤
│  进度条（44px）                                │
├──────┬────────────────────────┬──────────────┤
│      │                        │              │
│ 左侧 │      编辑区（flex: 1）   │  浮动知识面板  │
│ 导航 │                        │  （可折叠）    │
│240px │     max-width: 800px   │    280px     │
│      │                        │              │
└──────┴────────────────────────┴──────────────┘
```

### 内容宽度限制

- 编辑区最大宽度：`800px`
- 白板区域：无限制，自适应容器
- 知识面板：`280px`，可折叠为 `48px`

---

## ✨ 动画规范

### 动画类型

| 动画名称 | 时长 | 缓动 | 触发场景 |
|---------|------|------|---------|
| `slideUp` | 150ms | ease | 下拉菜单出现 |
| `expandDown` | 300ms | ease | 角色卡片展开 |
| `tipFadeIn` | 500ms | ease | 知识卡片出现 |
| `shimmer` | 1.5s | infinite | 进度条高光 |
| `pulse-dot` | 1.5s | infinite | 进度点脉冲 |

### 动画原则

1. **快速响应**：所有交互反馈动画 ≤ 150ms
2. **自然流畅**：使用 ease 缓动，避免 linear
3. **避免过度**：一次只有一个主动画
4. **尊重用户偏好**：检测 `prefers-reduced-motion`

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## ♿ 可访问性标准

### WCAG AA 合规清单

#### 1. 色彩对比度
- [x] 正常文本对比度 ≥ 4.5:1
- [x] 大文本对比度 ≥ 3:1
- [x] 图标对比度 ≥ 3:1
- [x] 不依赖颜色传递信息（形状+颜色）

#### 2. 键盘导航
- [x] 所有交互元素可通过 Tab 访问
- [x] 聚焦状态可见（`--shadow-glow`）
- [x] Tab 顺序符合视觉顺序
- [x] ESC 可关闭模态框/退出全屏

#### 3. 屏幕阅读器支持
- [ ] 所有图标有 aria-label
- [ ] 图片有 alt 文本
- [ ] 表单标签正确关联
- [ ] 动态内容有 aria-live

#### 4. 触摸目标
- [x] 最小触摸目标 44px（按钮、导航项）
- [x] 触摸目标间距 ≥ 8px
- [x] 防止误触

#### 5. 文本缩放
- [x] 支持 200% 缩放无布局破坏
- [x] 使用相对单位（rem/em）
- [x] 不使用固定高度限制文本

---

## 🎯 交互模式

### 1. 角色卡片编辑流程

```
初始状态（收起）
    ↓ 点击卡片
展开编辑表单
    ↓ 填写内容
点击保存 → 收起卡片 + 显示 Toast
点击取消 → 收起卡片 + 恢复原数据
点击其他卡片 → 收起当前 + 展开目标
```

### 2. 知识卡片触发流程

```
用户进入板块
    ↓
开始计时 5 秒
    ├─→ 超时 → 显示知识卡片
    ├─→ 输入关键词 → 立即显示
    └─→ 离开板块 → 取消计时
    
知识卡片显示后
    ├─→ 点击"我知道了" → 记录到知识计划 + 隐藏卡片
    └─→ 点击"跳过" → 隐藏卡片
```

### 3. 白板拖拽流程

```
左侧元素面板
    ↓ 开始拖拽
拖拽到画布
    ↓ 释放鼠标
创建元素实例
    ├─→ 自动定位到释放位置
    └─→ 显示 Toast "已添加: XX"

画布上元素
    ├─→ 点击 → 选中
    ├─→ 拖拽 → 移动位置
    └─→ 右键 → 删除菜单
```

### 4. 自动保存机制

```
用户编辑内容
    ↓
停止输入 2 秒
    ↓
触发自动保存
    ├─→ 更新保存状态 "已自动保存 HH:MM"
    └─→ 显示 Toast（可选）
```

---

## 📦 组件清单

### 基础组件

| 组件名称 | 文件路径 | 状态 |
|---------|---------|------|
| Button | `/components/Button.tsx` | 待开发 |
| Input | `/components/Input.tsx` | 待开发 |
| Card | `/components/Card.tsx` | 待开发 |
| Toast | `/components/Toast.tsx` | 待开发 |
| Progress | `/components/Progress.tsx` | 待开发 |

### 业务组件

| 组件名称 | 文件路径 | 状态 |
|---------|---------|------|
| CharacterCard | `/components/CharacterCard.tsx` | 待开发 |
| KnowledgeTip | `/components/KnowledgeTip.tsx` | 待开发 |
| Whiteboard | `/components/Whiteboard.tsx` | 待开发 |
| BlockEditor | `/components/BlockEditor.tsx` | 待开发 |
| FloatingPanel | `/components/FloatingPanel.tsx` | 待开发 |

---

## 🔧 开发指南

### CSS 变量使用

```css
/* ✅ 推荐：使用设计令牌 */
.my-button {
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-md);
  background: var(--color-primary-500);
  transition: all var(--transition-fast);
}

/* ❌ 避免：硬编码值 */
.my-button-bad {
  padding: 8px 16px;
  border-radius: 8px;
  background: #6C5CE7;
  transition: all 0.15s;
}
```

### 组件命名规范

```
组件文件：PascalCase（如 CharacterCard.tsx）
样式类名：kebab-case（如 character-card）
CSS 变量：camelCase（如 --color-primary-500）
```

### 状态管理

```typescript
interface Character {
  id: string;
  name: string;
  type: 'hero' | 'enemy' | 'npc';
  appearance: string;
  personality: string;
  abilities: string;
  catchphrase: string;
}

interface KnowledgeTip {
  id: string;
  subject: 'math' | 'chinese' | 'science' | 'english';
  title: string;
  content: string;
  formula?: string;
  triggered: boolean;
  accepted: boolean;
}
```

---

## 📚 参考资料

### 设计灵感
- [Notion](https://notion.so) - 块编辑器交互
- [Excalidraw](https://excalidraw.com) - 白板设计
- [BlockNote](https://github.com/TypeCellOS/BlockNote) - 块编辑器实现

### 设计系统参考
- [Tailwind CSS](https://tailwindcss.com) - 实用类设计
- [Chakra UI](https://chakra-ui.com) - 组件设计
- [Radix UI](https://radix-ui.com) - 无障碍组件

### WCAG 指南
- [WCAG 2.1 AA 标准](https://www.w3.org/WAI/WCAG21/quickref/)
- [色彩对比度检查工具](https://webaim.org/resources/contrastchecker/)

---

## 📝 更新日志

### v2.0 (2026-03-23)
- ✨ 新增：角色卡片原地展开编辑
- ✨ 新增：知识卡片智能触发机制
- ✨ 新增：白板左侧拖拽面板
- ✨ 新增：自动保存状态显示
- ✨ 新增：占位符块默认显示快捷选项
- ✨ 新增：完整设计令牌系统
- ✨ 新增：可折叠浮动知识面板
- 📝 完善：WCAG AA 合规标准
- 📝 完善：组件规范文档

### v1.0 (2026-03-22)
- 🎉 初始版本发布
- ✨ 基础布局和导航
- ✨ 六大策划板块
- ✨ BlockNote 风格编辑器
- ✨ Excalidraw 风格白板

---

**设计师签名**：天龙山的大师兄  
**审核状态**：待用户确认  
**下一步**：用户确认后进入开发阶段
