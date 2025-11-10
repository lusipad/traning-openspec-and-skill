# presentation Specification

## Purpose
TBD - created by archiving change add-claude-code-training-presentation. Update Purpose after archive.
## Requirements
### Requirement: 项目初始化和配置

系统 SHALL 提供完整的项目初始化配置,包括依赖管理、构建配置和开发环境。

#### Scenario: 项目初始化成功

- **WHEN** 开发者执行 `npm install`
- **THEN** 系统应安装所有必需依赖(Reveal.js 5.x、Vite、highlight.js)
- **AND** 生成正确的 package.json 和 package-lock.json 文件

#### Scenario: 开发服务器启动

- **WHEN** 开发者执行 `npm run dev`
- **THEN** Vite 开发服务器应在 `http://localhost:5173` 启动
- **AND** 支持热模块替换(HMR)
- **AND** 自动在浏览器中打开演示文稿

#### Scenario: 生产构建

- **WHEN** 开发者执行 `npm run build`
- **THEN** 系统应生成优化的静态文件到 `dist/` 目录
- **AND** 包含所有必需的 HTML、CSS、JavaScript 和资源文件
- **AND** 可直接部署到静态托管服务

### Requirement: 幻灯片内容组织

系统 SHALL 采用模块化结构组织幻灯片内容,按培训大纲的 8 个部分划分。

#### Scenario: 章节目录结构

- **WHEN** 查看 `slides/` 目录
- **THEN** 应包含以下子目录:
  - `01-opening/` (开场,3 张)
  - `02-core-concepts/` (核心认知,3 张)
  - `03-context-management/` (上下文管理,6 张)
  - `04-advanced-features/` (高级功能,9 张)
  - `05-team-collaboration/` (团队协作,8 张)
  - `06-best-practices/` (最佳实践,4 张)
  - `07-demo/` (现场演示,4 张)
  - `08-qa/` (Q&A,5 张)

#### Scenario: 单个幻灯片文件

- **WHEN** 查看任意幻灯片 HTML 文件
- **THEN** 文件应包含完整的 `<section>` 标签
- **AND** 包含标题、内容和演讲者备注(如适用)
- **AND** 使用语义化 HTML 结构

#### Scenario: 幻灯片加载

- **WHEN** 主页面加载时
- **THEN** 系统应按顺序加载所有章节的幻灯片
- **AND** 保持章节和顺序的逻辑关系
- **AND** 总计 42 张幻灯片

### Requirement: 代码语法高亮

系统 SHALL 支持多种编程语言的语法高亮显示。

#### Scenario: 代码块高亮

- **WHEN** 幻灯片包含 `<pre><code class="language-python">` 代码块
- **THEN** 系统应使用 highlight.js 自动高亮语法
- **AND** 支持 Python、Bash、JavaScript、TypeScript、JSON、Markdown 等语言
- **AND** 使用 Monokai 或类似的专业配色主题

#### Scenario: 行号显示

- **WHEN** 代码块包含 `data-line-numbers` 属性
- **THEN** 系统应显示行号
- **AND** 支持高亮特定行(如 `data-line-numbers="1-3,5"`)

#### Scenario: 代码片段复制

- **WHEN** 用户悬停在代码块上
- **THEN** 应显示复制按钮(可选功能)
- **AND** 点击后复制代码到剪贴板

### Requirement: 交互式演示组件

系统 SHALL 提供自定义 Web Components 用于交互式演示。

#### Scenario: 终端演示组件

- **WHEN** 幻灯片包含 `<terminal-demo>` 组件
- **THEN** 应渲染一个模拟终端界面
- **AND** 支持显示命令和输出
- **AND** 支持逐步显示效果(可选)

示例:
```html
<terminal-demo>
  <command>/clear</command>
  <output>Context cleared</output>
</terminal-demo>
```

#### Scenario: 代码编辑器演示

- **WHEN** 幻灯片包含 `<code-editor-demo>` 组件
- **THEN** 应渲染一个类似 VS Code 的编辑器界面
- **AND** 支持显示文件名、代码和行号
- **AND** 可选择性高亮代码修改部分

#### Scenario: 对比表格组件

- **WHEN** 幻灯片包含 `<comparison-table>` 组件
- **THEN** 应渲染一个对比表格
- **AND** 左右列或上下行对比清晰
- **AND** 支持使用 ✅ / ❌ 图标标记

### Requirement: 演讲者备注

系统 SHALL 支持演讲者备注视图,帮助讲师进行现场演示。

#### Scenario: 备注内容定义

- **WHEN** 幻灯片包含 `<aside class="notes">` 标签
- **THEN** 该内容应作为演讲者备注
- **AND** 在正常演示视图中不可见
- **AND** 在演讲者视图中显示

#### Scenario: 打开演讲者视图

- **WHEN** 演示过程中按下 `s` 键
- **THEN** 系统应在新窗口打开演讲者视图
- **AND** 显示当前幻灯片、备注、计时器和下一张预览
- **AND** 两个窗口保持同步

#### Scenario: 演讲者视图布局

- **WHEN** 查看演讲者视图
- **THEN** 布局应包含:
  - 左侧: 当前幻灯片大图
  - 右上: 下一张幻灯片预览
  - 右中: 演讲者备注
  - 右下: 计时器和幻灯片编号
- **AND** 布局响应式,适应不同屏幕尺寸

### Requirement: 导航和控制

系统 SHALL 提供多种导航方式,支持键盘、鼠标和触摸屏操作。

#### Scenario: 键盘导航

- **WHEN** 用户按下方向键
- **THEN** 应切换到对应方向的幻灯片
  - `→` / `Space`: 下一张
  - `←`: 上一张
  - `↑` / `↓`: 垂直导航(如有嵌套幻灯片)
  - `Home`: 第一张
  - `End`: 最后一张

#### Scenario: 概览模式

- **WHEN** 用户按下 `Esc` 或 `o` 键
- **THEN** 系统应进入概览模式
- **AND** 以网格形式显示所有幻灯片
- **AND** 点击任意幻灯片可跳转

#### Scenario: 全屏模式

- **WHEN** 用户按下 `f` 键
- **THEN** 系统应进入全屏模式
- **AND** 隐藏浏览器工具栏
- **AND** 再次按 `f` 或 `Esc` 退出全屏

#### Scenario: 进度指示

- **WHEN** 用户查看演示文稿
- **THEN** 应在底部显示进度条
- **AND** 实时更新当前进度百分比
- **AND** 可选择性显示幻灯片编号(如 "15 / 42")

### Requirement: PDF 导出

系统 SHALL 支持将演示文稿导出为 PDF 格式。

#### Scenario: PDF 打印模式

- **WHEN** 用户访问 `/?print-pdf` URL
- **THEN** 系统应加载为打印优化的布局
- **AND** 所有幻灯片垂直排列在单页
- **AND** 应用打印专用 CSS 样式

#### Scenario: PDF 生成

- **WHEN** 在打印模式下使用 Chrome 打印功能(Ctrl+P)
- **THEN** 应生成高质量 PDF 文件
- **AND** 每张幻灯片对应 PDF 一页
- **AND** 保持视觉样式一致性
- **AND** 代码高亮和图片正确渲染

#### Scenario: PDF 分享

- **WHEN** 生成的 PDF 文件被分享给学员
- **THEN** 学员应能离线查看完整内容
- **AND** 文字可选择和搜索
- **AND** 链接可点击(如果包含)

### Requirement: 视觉样式和主题

系统 SHALL 提供专业、清晰的视觉样式,符合技术培训场景。

#### Scenario: 主题配色

- **WHEN** 查看演示文稿
- **THEN** 应使用以下配色方案:
  - 背景: 白色或浅灰(#f5f5f5)
  - 主色: 深蓝(#1a365d)
  - 强调色: 橙色(#ed8936)
  - 成功色: 绿色(#38a169)
  - 警告色: 红色(#e53e3e)

#### Scenario: 字体配置

- **WHEN** 渲染文本内容
- **THEN** 应使用以下字体:
  - 标题: 微软雅黑 Bold, 36-44pt
  - 正文: 微软雅黑, 24-28pt
  - 代码: Consolas / Fira Code / Menlo, 20-24pt
- **AND** 字体回退到系统默认字体

#### Scenario: 动画效果

- **WHEN** 幻灯片切换时
- **THEN** 应使用适度的过渡动画(fade 或 slide)
- **AND** 动画时长 300-500ms
- **AND** 避免过度华丽的效果

#### Scenario: 响应式设计

- **WHEN** 在不同尺寸屏幕上查看
- **THEN** 布局应自适应调整
- **AND** 支持最小宽度 1024px 的屏幕
- **AND** 文字和图片比例保持可读性

### Requirement: 性能优化

系统 SHALL 确保快速加载和流畅的用户体验。

#### Scenario: 初始加载时间

- **WHEN** 用户首次访问演示文稿
- **THEN** 首屏加载时间应 < 3 秒(3G 网络)
- **AND** 核心 Reveal.js 和首张幻灯片优先加载

#### Scenario: 懒加载策略

- **WHEN** 用户浏览幻灯片时
- **THEN** 系统应按需加载后续幻灯片内容
- **AND** 预加载相邻的 2-3 张幻灯片
- **AND** 避免一次性加载所有图片和资源

#### Scenario: 资源优化

- **WHEN** 构建生产版本时
- **THEN** 图片应压缩并使用现代格式(WebP)
- **AND** JavaScript 和 CSS 应压缩和合并
- **AND** 启用 Gzip 或 Brotli 压缩

### Requirement: 可访问性

系统 SHALL 支持基本的无障碍访问功能。

#### Scenario: 键盘可访问性

- **WHEN** 用户仅使用键盘操作
- **THEN** 应能完成所有核心导航功能
- **AND** 焦点状态清晰可见
- **AND** Tab 键顺序符合逻辑

#### Scenario: 屏幕阅读器支持

- **WHEN** 使用屏幕阅读器访问
- **THEN** 幻灯片标题应正确朗读
- **AND** 图片应包含 alt 属性描述
- **AND** 使用语义化 HTML 标签

#### Scenario: 对比度

- **WHEN** 查看文本内容
- **THEN** 文字与背景对比度应 ≥ 4.5:1 (WCAG AA 标准)
- **AND** 代码块对比度应 ≥ 7:1

### Requirement: 开发者体验

系统 SHALL 提供良好的开发和维护体验。

#### Scenario: 热重载开发

- **WHEN** 开发者修改幻灯片内容或样式
- **THEN** 浏览器应自动刷新并保持当前页
- **AND** 无需手动刷新或重新导航

#### Scenario: 内容贡献指南

- **WHEN** 开发者查看项目文档
- **THEN** 应包含 CONTRIBUTING.md 文件
- **AND** 说明如何添加新幻灯片
- **AND** 说明命名约定和代码规范

#### Scenario: 组件复用

- **WHEN** 开发者需要创建新的交互组件
- **THEN** 应提供组件开发指南
- **AND** 组件应独立可测试
- **AND** 使用 Web Components 标准

### Requirement: 部署和托管

系统 SHALL 支持多种部署方式,便于在线访问和分享。

#### Scenario: 静态托管部署

- **WHEN** 开发者执行 `npm run build`
- **THEN** 生成的 `dist/` 目录应可直接部署到:
  - GitHub Pages
  - Netlify
  - Vercel
  - 或任何静态文件服务器

#### Scenario: 本地预览

- **WHEN** 开发者执行 `npm run preview`
- **THEN** 应启动本地服务器预览生产构建
- **AND** 验证所有功能在生产环境中正常工作

#### Scenario: 版本管理

- **WHEN** 需要维护不同版本的演示文稿
- **THEN** 应使用 Git 分支管理(如 `v1.0`, `v2.0`)
- **AND** 可通过不同 URL 访问不同版本

