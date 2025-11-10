# 设计文档: Claude Code 培训演示系统

## Context

构建一个专业的 Web 演示文稿系统,用于 90 分钟的 Claude Code 实践培训。系统需要支持代码展示、交互式组件、演讲者备注、PDF 导出等功能。

**约束条件**:
- 必须基于成熟的 JavaScript 框架(选定 Reveal.js)
- 需要良好的可维护性和可扩展性
- 支持模块化内容组织,便于后续更新
- 要求响应式设计,适配不同设备

**利益相关者**:
- 培训讲师:需要演讲者备注、快捷键导航
- 学员:需要清晰的视觉呈现、代码示例
- 内容维护者:需要易于编辑的内容结构

## Goals / Non-Goals

**目标**:
- 创建基于 Reveal.js 的模块化演示系统
- 实现 42 张幻灯片的完整内容(基于 90 分钟大纲)
- 集成代码语法高亮和交互式演示组件
- 提供演讲者备注和 PDF 导出功能
- 支持开发环境热重载

**非目标**:
- 不实现实时协作编辑功能
- 不开发移动端独立应用
- 不集成在线投票或问卷系统(可后续扩展)
- 不包含视频录制功能

## Decisions

### 1. 技术栈选择

**决策**: 使用 Reveal.js + Vite + ES6 模块

**理由**:
- Reveal.js 是最成熟的 HTML 演示框架,社区活跃,插件丰富
- Vite 提供快速的开发服务器和优化的生产构建
- ES6 模块化便于代码组织和维护

**备选方案**:
- Slidev: 虽然更现代,但学习曲线较陡,插件生态不如 Reveal.js 丰富
- Impress.js: 3D 效果炫酷但不适合技术培训的严肃场景
- Spectacle: React 生态,但对于简单演示略显复杂

### 2. 内容组织策略

**决策**: 采用"模块化 HTML 片段 + 主控文件"结构

```
slides/
├── 01-opening/          # 第1部分:开场
│   ├── title.html
│   ├── survey.html
│   └── agenda.html
├── 02-core-concepts/    # 第2部分:核心认知
│   ├── misconception.html
│   ├── evolution.html
│   └── principle.html
├── ...                  # 其他章节
└── index.js             # 幻灯片索引
```

**理由**:
- 每个 section 独立文件,便于维护
- 目录结构反映培训大纲逻辑
- 易于复用和重新组织内容

**备选方案**:
- 单一 Markdown 文件: 简单但不灵活,不便于复杂布局
- 完全编程式(JSX): 过度工程化,不适合内容为主的场景

### 3. 代码高亮方案

**决策**: 使用 Reveal.js 内置的 highlight.js 插件

**配置**:
```javascript
Reveal.initialize({
  plugins: [RevealHighlight],
  highlight: {
    theme: 'monokai',
    beforeHighlight: (hljs) => {
      hljs.registerLanguage('bash', ...);
    }
  }
});
```

**理由**:
- 与 Reveal.js 深度集成,开箱即用
- 支持所需的所有语言(Python、Bash、JavaScript、Markdown)
- 主题丰富,可自定义样式

### 4. 交互式组件实现

**决策**: 使用自定义 Web Components 封装交互逻辑

**组件列表**:
1. `<terminal-demo>`: 终端命令演示
2. `<code-editor-demo>`: 代码编辑器模拟
3. `<comparison-table>`: 对比表格组件

**示例**:
```html
<terminal-demo>
  <command>/clear</command>
  <output>Context cleared successfully</output>
  <command>/catchup</command>
  <output>Loading current branch changes...</output>
</terminal-demo>
```

**理由**:
- Web Components 原生支持,无需额外框架
- 可复用,易于在不同幻灯片中使用
- 可独立测试和维护

**备选方案**:
- iframe 嵌入: 性能差,不利于响应式设计
- 静态截图: 缺乏交互性,演示效果差

### 5. 演讲者备注管理

**决策**: 使用 Reveal.js 的 `<aside class="notes">` 标签

**示例**:
```html
<section>
  <h2>CLAUDE.md 最佳实践</h2>
  <p>高层次精选指引,不是全面手册</p>

  <aside class="notes">
    记得强调四大原则,举 @ 引用的反例。
    如果时间充裕,展示企业级 CLAUDE.md 模板。
  </aside>
</section>
```

**理由**:
- Reveal.js 原生支持,按 `s` 键打开演讲者视图
- 自动同步当前幻灯片和备注
- 显示计时器和预览下一张

### 6. PDF 导出方案

**决策**: 使用 Reveal.js 内置的 `?print-pdf` 参数 + Chrome 打印

**流程**:
```bash
# 启动服务器
npm run dev

# 浏览器访问
http://localhost:5173/?print-pdf

# Chrome 打印为 PDF
Ctrl+P → 保存为 PDF
```

**理由**:
- Reveal.js 官方推荐方案
- 自动处理分页和样式
- 保持视觉一致性

**备选方案**:
- Puppeteer 自动化: 过于复杂,维护成本高
- reveal-to-pdf 插件: 已过时,兼容性差

## Architecture

### 系统架构图

```
┌─────────────────────────────────────────┐
│         index.html (入口)                │
│  ┌────────────────────────────────────┐ │
│  │   Reveal.js 核心                   │ │
│  │  ┌──────────────────────────────┐ │ │
│  │  │  Plugin: Highlight.js        │ │ │
│  │  │  Plugin: Notes               │ │ │
│  │  │  Plugin: Markdown (可选)     │ │ │
│  │  └──────────────────────────────┘ │ │
│  └────────────────────────────────────┘ │
└─────────────────────────────────────────┘
              ↓ 加载
┌─────────────────────────────────────────┐
│       slides/ (模块化内容)              │
│  ├── 01-opening/                        │
│  ├── 02-core-concepts/                  │
│  ├── 03-context-management/             │
│  ├── 04-advanced-features/              │
│  ├── 05-team-collaboration/             │
│  ├── 06-best-practices/                 │
│  ├── 07-demo/                           │
│  └── 08-qa/                             │
└─────────────────────────────────────────┘
              ↓ 引用
┌─────────────────────────────────────────┐
│    public/ (静态资源)                   │
│  ├── css/                               │
│  │   ├── theme.css (自定义主题)        │
│  │   └── components.css                │
│  ├── images/                            │
│  └── fonts/                             │
└─────────────────────────────────────────┘
```

### 目录结构

```
claude-code-training-presentation/
├── package.json
├── vite.config.js
├── index.html                # 主入口
├── src/
│   ├── main.js               # Reveal.js 初始化
│   ├── components/           # Web Components
│   │   ├── terminal-demo.js
│   │   ├── code-editor-demo.js
│   │   └── comparison-table.js
│   └── utils/
│       └── slide-loader.js   # 幻灯片加载器
├── slides/                   # 幻灯片内容
│   ├── 01-opening/
│   ├── 02-core-concepts/
│   ├── 03-context-management/
│   ├── 04-advanced-features/
│   ├── 05-team-collaboration/
│   ├── 06-best-practices/
│   ├── 07-demo/
│   └── 08-qa/
├── public/
│   ├── css/
│   │   ├── theme.css
│   │   ├── components.css
│   │   └── print.css        # PDF 打印样式
│   ├── images/
│   │   ├── logo.png
│   │   └── diagrams/
│   └── fonts/
└── reference/                # 原始培训材料(已存在)
    ├── Claude_Code_培训_PPT大纲.md
    ├── Claude_Code_实践培训大纲.md
    ├── Claude_Code_实践速查卡.md
    └── Claude_Code_现场演示脚本.md
```

## Risks / Trade-offs

### 风险 1: 内容复杂度管理

**风险**: 42 张幻灯片内容量大,维护成本高

**缓解措施**:
- 采用模块化结构,每个章节独立维护
- 建立清晰的命名约定和目录结构
- 编写内容贡献指南(CONTRIBUTING.md)

### 风险 2: 浏览器兼容性

**风险**: 部分企业环境使用旧版浏览器

**缓解措施**:
- 确保 Chrome 80+、Firefox 75+、Safari 13+ 支持
- 在培训准备检查清单中明确浏览器要求
- 提供备用 PDF 版本

### 风险 3: 性能问题

**风险**: 大量代码块和交互组件可能影响性能

**缓解措施**:
- 使用懒加载,按需加载幻灯片内容
- 优化图片和字体资源
- 限制单页动画复杂度

### 权衡 1: 灵活性 vs 简单性

**选择**: 优先简单性

**权衡**:
- 使用 Reveal.js 的约定配置,而非完全自定义
- 限制 JavaScript 交互逻辑复杂度
- 避免过度工程化

### 权衡 2: 视觉效果 vs 加载速度

**选择**: 平衡两者,优先加载速度

**权衡**:
- 使用适度的过渡动画(fade、slide)
- 避免大量背景视频或动图
- 图片压缩和格式优化(WebP)

## Migration Plan

本项目为新建项目,无迁移需求。

**部署步骤**:
1. 初始化项目结构和依赖
2. 创建基础框架和配置
3. 按章节顺序创建幻灯片内容
4. 集成交互组件
5. 测试和优化
6. 生成 PDF 版本

**回滚策略**:
- 保留原始 Markdown 培训材料
- 可随时回退到传统演示方式
- Git 版本控制确保可追溯

## Open Questions

1. **Q**: 是否需要支持多语言版本(中英文切换)?
   **A**: 当前版本仅支持简体中文,后续可扩展

2. **Q**: 是否需要在线托管服务(GitHub Pages 等)?
   **A**: 建议托管,方便讲师随时访问和分享

3. **Q**: 演讲者备注是否需要支持富文本(图片、链接)?
   **A**: 当前仅支持纯文本,保持简洁

4. **Q**: 是否需要实现幻灯片版本管理(针对不同培训场景)?
   **A**: 后续可通过 Git 分支管理不同版本

5. **Q**: 交互式组件是否需要支持真实的命令执行?
   **A**: 不需要,仅模拟演示效果,降低复杂度
