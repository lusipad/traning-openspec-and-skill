# 实施任务清单

## 1. 项目基础设施搭建

### 1.1 初始化项目结构
- [ ] 创建项目根目录 `claude-code-training-presentation/`
- [ ] 初始化 Git 仓库
- [ ] 创建目录结构(src/, slides/, public/, reference/)
- [ ] 添加 .gitignore 文件

### 1.2 配置依赖管理
- [ ] 创建 package.json 配置文件
- [ ] 安装 Reveal.js 5.x
- [ ] 安装 Vite 构建工具
- [ ] 安装 highlight.js 代码高亮插件
- [ ] 安装开发依赖(如 vite-plugin-html)
- [ ] 执行 `npm install` 验证安装成功

### 1.3 配置构建工具
- [ ] 创建 vite.config.js 配置文件
- [ ] 配置开发服务器(端口、热重载)
- [ ] 配置生产构建优化
- [ ] 配置资源处理规则(图片、字体)
- [ ] 添加 npm scripts (dev, build, preview)

## 2. 核心框架实现

### 2.1 创建主入口文件
- [ ] 创建 index.html 作为主页面
- [ ] 引入 Reveal.js 核心库
- [ ] 配置基本 HTML 结构(div.reveal > div.slides)
- [ ] 添加必要的 meta 标签和标题

### 2.2 初始化 Reveal.js
- [ ] 创建 src/main.js 初始化脚本
- [ ] 配置 Reveal.initialize() 参数
- [ ] 加载 highlight.js 插件
- [ ] 加载 notes 演讲者备注插件
- [ ] 配置主题和过渡动画
- [ ] 测试基本幻灯片切换功能

### 2.3 实现幻灯片加载器
- [ ] 创建 src/utils/slide-loader.js
- [ ] 实现动态加载 HTML 片段的函数
- [ ] 按章节顺序加载所有幻灯片
- [ ] 处理加载错误和异常情况
- [ ] 验证总幻灯片数为 42 张

## 3. 交互式组件开发

### 3.1 开发终端演示组件
- [ ] 创建 src/components/terminal-demo.js
- [ ] 定义 Web Component 类
- [ ] 实现 HTML 模板和样式
- [ ] 解析 `<command>` 和 `<output>` 子元素
- [ ] 添加命令提示符和输出格式化
- [ ] 注册自定义元素 `<terminal-demo>`
- [ ] 在示例幻灯片中测试

### 3.2 开发代码编辑器演示组件
- [ ] 创建 src/components/code-editor-demo.js
- [ ] 定义 Web Component 类
- [ ] 实现类似 VS Code 的界面样式
- [ ] 支持文件名、行号显示
- [ ] 支持代码语法高亮集成
- [ ] 支持高亮特定行或修改部分
- [ ] 注册自定义元素 `<code-editor-demo>`
- [ ] 在示例幻灯片中测试

### 3.3 开发对比表格组件
- [ ] 创建 src/components/comparison-table.js
- [ ] 定义 Web Component 类
- [ ] 实现响应式表格布局
- [ ] 支持 ✅ / ❌ 图标渲染
- [ ] 支持左右对比和上下对比模式
- [ ] 添加样式美化(边框、间距、颜色)
- [ ] 注册自定义元素 `<comparison-table>`
- [ ] 在示例幻灯片中测试

## 4. 幻灯片内容创建

### 4.1 第1部分:开场 (3 张)
- [ ] 创建 slides/01-opening/ 目录
- [ ] 创建 title.html (Slide 1: 标题页)
- [ ] 创建 survey.html (Slide 2: 快速调研)
- [ ] 创建 agenda.html (Slide 3: 培训议程)
- [ ] 添加演讲者备注

### 4.2 第2部分:核心认知重塑 (3 张)
- [ ] 创建 slides/02-core-concepts/ 目录
- [ ] 创建 misconception.html (Slide 4: 认知升级对比表)
- [ ] 创建 evolution.html (Slide 5: 智能体演进三阶段)
- [ ] 创建 principle.html (Slide 6: 核心原则)
- [ ] 添加代码示例和演讲者备注

### 4.3 第3部分:上下文管理实战 (6 张)
- [ ] 创建 slides/03-context-management/ 目录
- [ ] 创建 token-crisis.html (Slide 7: 200k Token 危机)
- [ ] 创建 strategies.html (Slide 8: 三种管理策略对比表)
- [ ] 创建 doc-memory.html (Slide 9: 文档记忆法流程图)
- [ ] 创建 claude-md-intro.html (Slide 10: CLAUDE.md 核心定位)
- [ ] 创建 claude-md-antipatterns.html (Slide 11: 反模式对比)
- [ ] 创建 claude-md-enterprise.html (Slide 12: 企业级实践)
- [ ] 添加代码示例和演讲者备注

### 4.4 第4部分:高级功能应用 (9 张)
- [ ] 创建 slides/04-advanced-features/ 目录
- [ ] 创建 hooks-intro.html (Slide 13: Hooks 核心对比)
- [ ] 创建 hooks-best-practices.html (Slide 14: Hooks 最佳实践)
- [ ] 创建 skills-vs-mcp.html (Slide 15: Skills > MCP)
- [ ] 创建 mcp-correct-role.html (Slide 16: MCP 正确定位)
- [ ] 创建 skills-advantages.html (Slide 17: Skills 优势)
- [ ] 创建 golden-rule.html (Slide 18: 工具映射 UI 黄金法则)
- [ ] 创建 slack-case.html (Slide 19: Slack 案例对比)
- [ ] 创建 subagents.html (Slide 20: 子代理慎用)
- [ ] 创建 sdk.html (Slide 21: Claude Code SDK)
- [ ] 添加代码示例和演讲者备注

### 4.5 第5部分:团队工程化 (8 张)
- [ ] 创建 slides/05-team-collaboration/ 目录
- [ ] 创建 gha-intro.html (Slide 22: GitHub Actions 终极武器)
- [ ] 创建 gha-enterprise.html (Slide 23: 企业级应用案例)
- [ ] 创建 gha-improvement.html (Slide 24: 持续改进循环)
- [ ] 创建 openspec-overview.html (Slide 25: OpenSpec 概览)
- [ ] 创建 openspec-value.html (Slide 26: OpenSpec 核心价值)
- [ ] 创建 openspec-structure.html (Slide 27: 文件结构)
- [ ] 创建 history-mining.html (Slide 28: History 挖掘)
- [ ] 创建 settings.html (Slide 29: settings.json 配置)
- [ ] 添加流程图、代码示例和演讲者备注

### 4.6 第6部分:最佳实践 (4 张)
- [ ] 创建 slides/06-best-practices/ 目录
- [ ] 创建 simplicity.html (Slide 30: 简单性至上决策树)
- [ ] 创建 slash-commands.html (Slide 31: 斜杠命令少即是多)
- [ ] 创建 multi-agent.html (Slide 32: 多智能体两种模式)
- [ ] 创建 empathy.html (Slide 33: 换位思考原则)
- [ ] 创建 summary.html (Slide 34: 核心要点总结)
- [ ] 添加演讲者备注

### 4.7 第7部分:现场演示 (4 张)
- [ ] 创建 slides/07-demo/ 目录
- [ ] 创建 demo-prep.html (Slide 35: 演示准备)
- [ ] 创建 demo-placeholder-1.html (Slide 36: 演示空间 1)
- [ ] 创建 demo-placeholder-2.html (Slide 37: 演示空间 2)
- [ ] 创建 demo-placeholder-3.html (Slide 38: 演示空间 3)
- [ ] 添加演讲者备注说明

### 4.8 第8部分:Q&A (4 张)
- [ ] 创建 slides/08-qa/ 目录
- [ ] 创建 faq.html (Slide 39: 常见问题)
- [ ] 创建 action-plan.html (Slide 40: 立即行动清单)
- [ ] 创建 resources.html (Slide 41: 学习资源)
- [ ] 创建 closing.html (Slide 42: 感谢与联系方式)
- [ ] 添加演讲者备注

## 5. 视觉样式和主题

### 5.1 自定义主题开发
- [ ] 创建 public/css/theme.css
- [ ] 定义配色方案(深蓝、橙色、绿色、红色)
- [ ] 配置字体(微软雅黑、Consolas)
- [ ] 设置标题和正文样式
- [ ] 配置代码块样式
- [ ] 设置过渡动画效果

### 5.2 组件样式
- [ ] 创建 public/css/components.css
- [ ] 为 terminal-demo 添加样式
- [ ] 为 code-editor-demo 添加样式
- [ ] 为 comparison-table 添加样式
- [ ] 确保响应式布局

### 5.3 打印样式
- [ ] 创建 public/css/print.css
- [ ] 优化 PDF 导出样式
- [ ] 处理分页和布局
- [ ] 确保代码块正确渲染
- [ ] 测试 PDF 生成效果

## 6. 功能集成和测试

### 6.1 演讲者备注功能
- [ ] 在每个幻灯片中添加 `<aside class="notes">`
- [ ] 测试按 `s` 键打开演讲者视图
- [ ] 验证备注内容正确显示
- [ ] 验证计时器和预览功能
- [ ] 测试多屏同步

### 6.2 导航功能测试
- [ ] 测试键盘导航(方向键、Home、End)
- [ ] 测试概览模式(按 Esc 或 o)
- [ ] 测试全屏模式(按 f)
- [ ] 测试进度条显示
- [ ] 测试幻灯片编号显示

### 6.3 代码高亮测试
- [ ] 测试 Python 代码高亮
- [ ] 测试 Bash 代码高亮
- [ ] 测试 JavaScript 代码高亮
- [ ] 测试 JSON 代码高亮
- [ ] 测试 Markdown 代码高亮
- [ ] 测试行号显示功能

### 6.4 交互组件测试
- [ ] 测试所有 `<terminal-demo>` 组件
- [ ] 测试所有 `<code-editor-demo>` 组件
- [ ] 测试所有 `<comparison-table>` 组件
- [ ] 验证组件在不同浏览器中的表现

## 7. 资源准备和优化

### 7.1 静态资源收集
- [ ] 创建 public/images/ 目录
- [ ] 准备 Logo 图片
- [ ] 创建或引用流程图、架构图
- [ ] 优化图片大小和格式(WebP)
- [ ] 添加图片 alt 属性

### 7.2 字体资源
- [ ] 检查系统字体可用性
- [ ] 配置字体回退方案
- [ ] 考虑 Web 字体加载(可选)

### 7.3 性能优化
- [ ] 启用代码分割和懒加载
- [ ] 压缩 JavaScript 和 CSS
- [ ] 优化图片加载策略
- [ ] 测试首屏加载时间
- [ ] 使用 Lighthouse 评估性能

## 8. PDF 导出功能

### 8.1 配置 PDF 导出
- [ ] 测试 `/?print-pdf` 参数
- [ ] 验证打印布局正确
- [ ] 调整打印样式(public/css/print.css)
- [ ] 测试 Chrome 打印功能

### 8.2 生成 PDF 文件
- [ ] 访问 `http://localhost:5173/?print-pdf`
- [ ] 使用 Chrome 打印为 PDF
- [ ] 验证所有 42 张幻灯片正确分页
- [ ] 验证代码高亮和图片清晰
- [ ] 保存 PDF 文件供分享

## 9. 文档和指南

### 9.1 项目文档
- [ ] 创建 README.md 项目说明
- [ ] 创建 CONTRIBUTING.md 贡献指南
- [ ] 记录依赖安装和启动步骤
- [ ] 记录构建和部署流程
- [ ] 添加常见问题解答

### 9.2 开发者指南
- [ ] 编写幻灯片添加指南
- [ ] 编写组件开发指南
- [ ] 编写样式定制指南
- [ ] 提供示例代码和模板

### 9.3 讲师使用指南
- [ ] 编写演讲者备注使用说明
- [ ] 编写快捷键列表
- [ ] 编写 PDF 生成步骤
- [ ] 提供培训前检查清单

## 10. 部署和发布

### 10.1 本地测试
- [ ] 执行 `npm run dev` 测试开发模式
- [ ] 执行 `npm run build` 测试生产构建
- [ ] 执行 `npm run preview` 预览生产版本
- [ ] 在多个浏览器中测试(Chrome、Firefox、Safari)
- [ ] 在不同屏幕尺寸下测试

### 10.2 部署配置
- [ ] 选择托管服务(GitHub Pages / Netlify / Vercel)
- [ ] 配置部署脚本或 CI/CD
- [ ] 部署到生产环境
- [ ] 验证在线访问正常
- [ ] 配置自定义域名(可选)

### 10.3 版本管理
- [ ] 创建 Git 标签(如 v1.0.0)
- [ ] 推送代码到远程仓库
- [ ] 生成 Release 说明
- [ ] 附加 PDF 文件到 Release

## 11. 最终验收

### 11.1 功能验收
- [ ] 验证所有 42 张幻灯片正确显示
- [ ] 验证所有代码高亮正常工作
- [ ] 验证所有交互组件正常工作
- [ ] 验证演讲者备注功能正常
- [ ] 验证 PDF 导出功能正常
- [ ] 验证所有导航功能正常

### 11.2 内容验收
- [ ] 对照 PPT 大纲检查内容完整性
- [ ] 检查所有演讲者备注是否添加
- [ ] 检查代码示例是否准确
- [ ] 检查拼写和格式错误

### 11.3 性能验收
- [ ] 首屏加载时间 < 3 秒
- [ ] 幻灯片切换流畅无卡顿
- [ ] 移动端和桌面端都能正常使用
- [ ] 无 JavaScript 错误

### 11.4 培训前准备
- [ ] 提前 1 周完成所有开发
- [ ] 提前 3 天进行完整彩排
- [ ] 提前 1 天生成最终 PDF
- [ ] 培训当天测试投影和网络

## 依赖关系说明

**串行依赖**:
- 1 → 2 → 3 (基础设施 → 框架 → 组件)
- 4 需要 2、3 完成(内容创建依赖框架和组件)
- 5 需要 4 完成(样式依赖内容结构)
- 6 需要 4、5 完成(测试依赖内容和样式)
- 8 需要 6 完成(PDF 导出依赖所有功能就绪)
- 10 需要 6、7、8、9 完成(部署前需全部验收)

**并行可能**:
- 3.1、3.2、3.3 可并行开发(独立组件)
- 4.1 ~ 4.8 部分可并行(不同章节内容)
- 5.1、5.2、5.3 可并行(不同样式文件)
- 9.1、9.2、9.3 可并行(不同文档)

**估算时间**:
- 总任务数: ~150 个子任务
- 预计工作量: 40-60 小时
- 建议时间线: 2-3 周全职开发
