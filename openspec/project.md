# Project Context

## Purpose

这是一个 **Claude Code 实践培训资源库**,为企业研发团队提供高质量、开箱即用的 AI 辅助编程培训材料。

**核心目标:**
- 帮助企业快速开展 Claude Code 内部培训
- 提供标准化的培训大纲和演示文稿
- 通过实践导向的教学方法提升学习效果
- 建立可维护、可扩展的培训资源管理体系

**目标受众:**
- 企业内部培训讲师
- 研发团队成员(学习者)
- 希望改进培训内容的贡献者

## Tech Stack

### 核心技术

- **Reveal.js 5.x** - Web 演示文稿框架,用于构建交互式培训幻灯片
- **Vite** - 现代化前端构建工具,提供快速开发体验
- **OpenSpec** - 规范驱动开发工具,管理变更提案和功能规范
- **Markdown** - 主要文档格式,用于培训材料和规范文档
- **highlight.js** - 代码语法高亮库,支持多种编程语言

### 辅助工具

- **Git** - 版本控制
- **npm** - 包管理
- **Node.js** - 运行时环境(开发服务器)

## Project Conventions

### Code Style

- **语言**: 所有培训内容和文档使用中文(面向中文企业用户)
- **Markdown 规范**:
  - 标题层级: `#` (文档标题) → `##` (主要章节) → `###` (子章节)
  - 代码块使用语言标识符: \`\`\`bash, \`\`\`python, \`\`\`javascript
  - 链接使用相对路径: `[文档](./path/to/doc.md)`
- **命名约定**:
  - 文件名使用中文 + 下划线: `Claude_Code_实践培训大纲.md`
  - 目录名使用英文小写 + 连字符: `claude-code-training-presentation/`
  - 幻灯片目录使用数字前缀: `01-opening/`, `02-core-concepts/`
- **简洁优先**: 避免过度复杂的实现,优先选择清晰易懂的方案

### Architecture Patterns

- **模块化组织**: 培训内容按章节独立组织,便于单独使用和更新
- **单一职责**:
  - `reference/` - 仅存放参考文档,不包含代码
  - `claude-code-training-presentation/` - 完整的演示系统,独立可运行
  - `openspec/` - 仅用于规范管理,不混入业务代码
- **关注点分离**:
  - 培训内容与演示框架分离(slides/ 与 src/)
  - 配置与代码分离(package.json, vite.config.js)
- **可复用性**: 演示文稿组件设计为可在不同幻灯片中复用

### Testing Strategy

- **手动测试为主**: 培训材料主要通过人工审阅和试讲验证
- **演示文稿测试**:
  - 开发环境测试: `npm run dev` 验证热重载和功能正常
  - 生产构建测试: `npm run build && npm run preview` 验证构建产物
  - PDF 导出测试: 验证 `?print-pdf` 模式和打印输出
  - 跨浏览器测试: 至少在 Chrome 和 Firefox 上验证
- **文档质量检查**:
  - Markdown 格式正确性(通过编辑器或 linter)
  - 链接有效性(相对路径能正确解析)
  - 代码示例可执行性(如适用)

### Git Workflow

- **OpenSpec 变更提案流程**:
  - 新功能或重大变更: 必须先创建 OpenSpec 提案 (`/openspec:proposal`)
  - Bug 修复或文档更正: 可直接创建 PR
  - 提案批准后: 使用 `/openspec:apply` 实施变更
  - 部署后: 使用 `openspec archive` 归档变更
- **分支策略**:
  - `main` - 稳定版本,所有 PR 合并目标
  - `feature/xxx` - 功能开发分支
  - `fix/xxx` - Bug 修复分支
- **提交信息规范**:
  - 使用语义化提交: `feat:`, `fix:`, `docs:`, `chore:`
  - 中文描述,简洁明了
  - 示例: `feat(openspec): 添加文档增强提案`
- **PR 规范**:
  - 标题清晰描述变更内容
  - 包含变更说明和测试步骤
  - 大型变更应关联 OpenSpec 提案

## Domain Context

### Claude Code 基础知识

- **Claude Code** 是 Anthropic 开发的 AI 编程助手,集成在命令行和 IDE 中
- 核心能力: 代码生成、重构、调试、测试、文档编写
- 使用方式: 自然语言对话式交互,支持多轮上下文

### 培训设计理念

- **90 分钟标准时长**: 适合企业内部半天培训
- **实践优先**: 30% 理论讲解 + 70% 实际操作演示
- **渐进式学习**:
  1. 核心认知(为什么要用)
  2. 基础操作(怎么用)
  3. 高级功能(用得好)
  4. 团队协作(规模化)
  5. 最佳实践(避坑指南)
- **现场演示**: 包含 4-5 个典型场景的 Live Demo

### 培训内容结构

参考 `reference/Claude_Code_实践培训大纲.md`:
1. 开场(3 分钟) - 破冰 + 目标设定
2. 核心认知(10 分钟) - AI 编程的价值和原理
3. 上下文管理(15 分钟) - Claude Code 的关键能力
4. 高级功能(20 分钟) - MCP、批处理、OpenSpec
5. 团队协作(15 分钟) - 代码审查、知识传递
6. 最佳实践(10 分钟) - 提示词技巧、常见问题
7. 现场演示(15 分钟) - Live Coding
8. Q&A(12 分钟) - 互动答疑

### 受众特征

- **技术背景**: 有编程经验的研发人员
- **AI 经验**: 大多数为 AI 工具新手
- **学习动机**: 希望提高开发效率,保持技术竞争力
- **关注点**: 实际效果、上手难度、团队推广

## Important Constraints

### 技术约束

- **浏览器兼容性**: 演示文稿需支持现代浏览器(Chrome, Firefox, Edge, Safari)
- **离线使用**: 演示文稿应能导出 PDF,支持无网络环境使用
- **性能要求**: 演示文稿加载时间 < 3 秒(3G 网络)

### 内容约束

- **语言**: 必须使用中文(目标用户为中文企业)
- **时长**: 标准版培训控制在 90 分钟内
- **版本**: 培训内容基于 Claude Code 最新稳定版本

### 许可和使用

- **内部使用**: 培训材料供企业内部培训使用
- **保密性**: 如涉及企业内部案例,需做脱敏处理
- **更新频率**: 随 Claude Code 重大更新及时同步培训内容

## External Dependencies

### 文档和资源

- **Claude Code 官方文档**: https://docs.claude.com/en/docs/claude-code
  - 功能参考和最新特性
  - API 文档和配置说明
- **OpenSpec GitHub 仓库**: https://github.com/openspec-dev/openspec
  - 规范管理工具使用说明
  - 最佳实践参考
- **Reveal.js 官方文档**: https://revealjs.com/
  - 演示框架配置和插件
  - 主题定制和扩展

### 相关工具

- **Claude Code CLI**: AI 助手命令行工具(培训演示依赖)
- **Vite 文档**: https://vitejs.dev/
  - 构建配置和优化
- **highlight.js**: https://highlightjs.org/
  - 代码高亮语言支持

### 外部服务

- **GitHub**: 项目托管和协作
- **npm Registry**: 依赖包管理

### 学习资源

- `reference/2025年顶尖科技企业AI赋能内部研发流程研究报告.pdf` - 行业背景参考
- `reference/不同类型科技公司内部如何应用大模型与自动化工具提升研发效率.pdf` - 实践案例
