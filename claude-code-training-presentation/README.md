# Claude Code 实践培训演示文稿系统

基于 Reveal.js 构建的 Claude Code 90分钟实践培训演示文稿,包含 42 张精心设计的幻灯片。

## 特性

- ✅ **42 张专业幻灯片**: 完整覆盖 90 分钟培训大纲
- 🎨 **精美视觉设计**: 深色主题,品牌配色,响应式布局
- 🧩 **交互式组件**:
  - `<terminal-demo>`: 终端命令演示
  - `<code-editor-demo>`: VS Code 风格代码编辑器
  - `<comparison-table>`: 对比表格组件
- 📝 **演讲者备注**: 每张幻灯片都有详细的演讲提示
- 📄 **PDF 导出**: 支持一键导出为 PDF 文件
- ⚡ **快速开发**: Vite 驱动,热重载支持

## 项目结构

```
claude-code-training-presentation/
├── package.json              # 项目配置
├── vite.config.js           # Vite 配置
├── index.html               # 主入口文件
├── src/                     # 源代码
│   ├── main.js              # Reveal.js 初始化
│   ├── components/          # Web Components
│   │   ├── terminal-demo.js
│   │   ├── code-editor-demo.js
│   │   └── comparison-table.js
│   └── utils/
│       └── slide-loader.js  # 幻灯片加载器
├── slides/                  # 幻灯片内容(42张)
│   ├── 01-opening/          # 第1部分:开场 (3张)
│   ├── 02-core-concepts/    # 第2部分:核心认知 (3张)
│   ├── 03-context-management/  # 第3部分:上下文管理 (6张)
│   ├── 04-advanced-features/   # 第4部分:高级功能 (9张)
│   ├── 05-team-collaboration/  # 第5部分:团队工程化 (8张)
│   ├── 06-best-practices/      # 第6部分:最佳实践 (5张)
│   ├── 07-demo/                # 第7部分:现场演示 (4张)
│   └── 08-qa/                  # 第8部分:Q&A (4张)
└── public/                  # 静态资源
    └── css/
        ├── theme.css        # 自定义主题
        ├── components.css   # 组件样式
        └── print.css        # PDF 打印样式
```

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

浏览器会自动打开 `http://localhost:5173`

### 3. 构建生产版本

```bash
npm run build
```

构建输出在 `dist/` 目录

### 4. 预览生产版本

```bash
npm run preview
```

## 使用说明

### 导航控制

- **方向键**: 切换幻灯片
- **空格键**: 下一张
- **Esc / O**: 概览模式
- **F**: 全屏模式
- **S**: 演讲者备注视图
- **?**: 显示帮助

### 演讲者备注

按 `S` 键打开演讲者视图,可以看到:
- 当前幻灯片
- 演讲者备注
- 下一张幻灯片预览
- 计时器

### PDF 导出

1. 启动开发服务器: `npm run dev`
2. 浏览器访问: `http://localhost:5173/?print-pdf`
3. Chrome 打印 (Ctrl+P)
4. 目标选择"保存为 PDF"
5. 布局选择"横向"
6. 边距选择"无"
7. 保存

## 自定义组件使用

### 终端演示组件

```html
<terminal-demo>
  <command>/clear</command>
  <output>Context cleared successfully</output>
  <command>npm install</command>
  <output>added 12 packages</output>
</terminal-demo>
```

### 代码编辑器组件

```html
<code-editor-demo filename="app.js" highlight="3-5">
function hello() {
  console.log("Hello World");
  return true;
}
</code-editor-demo>
```

### 对比表格组件

```html
<comparison-table>
  <header>
    <col>传统方式</col>
    <col>Claude Code 方式</col>
  </header>
  <row>
    <cell status="no">手动编写</cell>
    <cell status="yes">AI 辅助</cell>
  </row>
</comparison-table>
```

## 培训大纲

1. **开场** (5分钟)
2. **核心认知重塑** (15分钟)
3. **上下文管理实战** (20分钟)
4. **高级功能应用** (25分钟)
5. **团队工程化** (20分钟)
6. **最佳实践** (10分钟)
7. **现场演示** (10分钟)
8. **Q&A** (5分钟)

## 技术栈

- **Reveal.js 5.x**: HTML 演示框架
- **Vite 5.x**: 现代前端构建工具
- **Web Components**: 自定义交互组件
- **CSS3**: 响应式样式和动画

## 浏览器要求

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 常见问题

**Q: 幻灯片总数不对?**
A: 运行 `find slides -name "*.html" | wc -l` 应该显示 42

**Q: 自定义组件不显示?**
A: 检查浏览器控制台是否有 JavaScript 错误

**Q: PDF 导出样式不对?**
A: 确保使用 Chrome 浏览器,并按照导出步骤操作

## 许可证

MIT

## 联系方式

如有问题或建议,请联系培训团队。
