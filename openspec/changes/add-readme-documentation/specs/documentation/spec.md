## ADDED Requirements

### Requirement: 项目 README 文档

项目 SHALL 提供根目录的 README.md 文件,清晰介绍项目目的、内容和使用方式。

#### Scenario: README 基本信息完整性

- **WHEN** 新用户打开项目根目录的 README.md
- **THEN** 文档应包含以下章节:
  - 项目标题和简介(1-2 句话说明项目是什么)
  - 项目背景和目标
  - 目录结构说明
  - 快速开始指南
  - 贡献指南(简要或链接)
- **AND** 用户能在 1 分钟内理解项目的核心价值

#### Scenario: 目录结构说明

- **WHEN** 用户查看 README 的"目录结构"章节
- **THEN** 应说明以下目录的用途:
  - `reference/` - 培训大纲、速查卡、演示脚本等参考资料
  - `claude-code-training-presentation/` - 基于 Reveal.js 的 Web 演示文稿
  - `openspec/` - OpenSpec 规范管理系统
  - `.claude/` - Claude Code 工作区配置
- **AND** 每个目录附带简短说明(1 句话)

#### Scenario: 快速开始指南

- **WHEN** 用户想要使用培训材料
- **THEN** README 应提供清晰的步骤:
  - 如何查看培训大纲和参考资料
  - 如何运行 Web 演示文稿(npm install, npm run dev)
  - 如何导出 PDF 版本
- **AND** 命令示例使用代码块格式化

#### Scenario: 文档可读性

- **WHEN** 在 GitHub 上查看 README.md
- **THEN** Markdown 应正确渲染
- **AND** 使用标题层级组织内容(#, ##, ###)
- **AND** 使用列表、代码块增强可读性
- **AND** 文档长度适中(100-300 行)

### Requirement: AI 助手指令文档(CLAUDE.md / AGENTS.md)

项目根目录的 CLAUDE.md 和 AGENTS.md SHALL 提供 AI 助手需要的项目上下文信息。

#### Scenario: OpenSpec 管理块保留

- **WHEN** AI 助手读取 CLAUDE.md 或 AGENTS.md
- **THEN** 文件应保留 OpenSpec 管理的指令块:
  ```markdown
  <!-- OPENSPEC:START -->
  # OpenSpec Instructions
  ...
  <!-- OPENSPEC:END -->
  ```
- **AND** 管理块内容由 OpenSpec 工具自动维护
- **AND** 管理块不应手动修改

#### Scenario: 项目特定上下文

- **WHEN** AI 助手需要了解项目背景
- **THEN** CLAUDE.md 应在 OpenSpec 管理块外提供以下信息:
  - 项目类型(Claude Code 实践培训资源库)
  - 项目主要目标(提供高质量培训材料)
  - 关键约定(中文为主、使用 OpenSpec 管理变更)
  - 技术栈(Reveal.js、Markdown、OpenSpec)
- **AND** AGENTS.md 应与 CLAUDE.md 保持一致

#### Scenario: 内容分离

- **WHEN** 查看 CLAUDE.md 内容
- **THEN** 应使用 Markdown 注释分隔不同部分:
  ```markdown
  <!-- OPENSPEC:START -->
  ...OpenSpec managed content...
  <!-- OPENSPEC:END -->

  <!-- Project-specific context below -->
  ## Project Background
  ...
  ```
- **AND** 确保自定义内容不干扰 OpenSpec 工具识别

### Requirement: OpenSpec 项目上下文(project.md)

openspec/project.md SHALL 提供详细的项目约定和上下文,供 AI 助手在创建变更提案时参考。

#### Scenario: 项目目的填写

- **WHEN** AI 助手读取 openspec/project.md 的"Purpose"章节
- **THEN** 应说明:
  - 这是一个 Claude Code 实践培训资源库
  - 目标是为企业内部培训提供高质量材料
  - 包含培训大纲、演示文稿、参考资料

#### Scenario: 技术栈说明

- **WHEN** AI 助手读取"Tech Stack"章节
- **THEN** 应列出主要技术:
  - Reveal.js (Web 演示文稿框架)
  - Vite (构建工具)
  - OpenSpec (规范管理)
  - Markdown (文档格式)
  - highlight.js (代码高亮)

#### Scenario: 项目约定

- **WHEN** AI 助手需要了解开发约定
- **THEN** project.md 应说明:
  - **Code Style**: 中文注释、简洁优先
  - **Architecture Patterns**: 模块化组织、单一职责
  - **Git Workflow**: 使用 OpenSpec 创建变更提案,功能分支开发
  - **Testing Strategy**: 手动测试演示文稿功能

#### Scenario: 领域上下文

- **WHEN** AI 助手需要理解培训领域知识
- **THEN** project.md 应说明:
  - Claude Code 是 Anthropic 的官方 AI 编程助手
  - 培训面向企业研发团队
  - 重点是实践操作而非理论讲解
  - 培训时长标准为 90 分钟

#### Scenario: 外部依赖

- **WHEN** AI 助手需要了解外部服务
- **THEN** project.md 应列出:
  - Reveal.js 官方文档(配置参考)
  - OpenSpec GitHub 仓库(规范参考)
  - Claude Code 官方文档(培训内容来源)

### Requirement: 文档一致性

所有文档 SHALL 保持信息一致,避免矛盾或重复。

#### Scenario: 信息分层

- **WHEN** 同一信息需要在多个文档中出现
- **THEN** 应遵循以下原则:
  - README.md: 简要概述,面向所有用户
  - CLAUDE.md/AGENTS.md: 中等详细度,面向 AI 助手
  - openspec/project.md: 详细说明,面向 AI 和开发者
- **AND** 避免完全重复内容

#### Scenario: 链接引用

- **WHEN** 文档需要引用其他文档或资源
- **THEN** 使用相对路径 Markdown 链接:
  - `[演示文稿](./claude-code-training-presentation/)`
  - `[OpenSpec 文档](./openspec/AGENTS.md)`
- **AND** 确保链接有效,不产生 404

#### Scenario: 版本同步

- **WHEN** 项目结构或功能发生变化
- **THEN** 相关文档应同步更新
- **AND** 在提交信息中说明文档变更

### Requirement: 贡献指南

README.md SHALL 提供贡献指南,说明如何参与项目改进。

#### Scenario: 贡献流程说明

- **WHEN** 用户想要贡献内容
- **THEN** README 应说明:
  - 如何提交问题(Issue)
  - 如何创建 Pull Request
  - 是否需要创建 OpenSpec 变更提案
  - 代码审查流程

#### Scenario: OpenSpec 工作流提示

- **WHEN** 用户需要添加新功能
- **THEN** 贡献指南应提示:
  - 对于新功能,需要先创建 OpenSpec 变更提案
  - 对于文档修正、bug 修复,可直接提交 PR
  - 参考 `openspec/AGENTS.md` 了解详细流程

#### Scenario: 联系方式

- **WHEN** 用户需要帮助或讨论
- **THEN** 应提供联系方式:
  - GitHub Issues 链接
  - 或项目维护者联系方式
  - 或社区讨论渠道(如适用)
