# 项目基础文档完善

## Why

当前项目缺少基础文档,影响项目的可发现性和可维护性:
- 缺少 README.md,新用户无法快速了解项目目的、内容和使用方式
- CLAUDE.md 和 AGENTS.md 只包含 OpenSpec 通用指令,缺少项目特定的上下文信息
- openspec/project.md 尚未填写实际项目信息,仍为模板占位符
- 没有清晰的项目介绍帮助协作者或学习者理解这个培训资源库的价值

通过补充完整的项目文档,可以:
- 提升项目的专业度和可用性
- 帮助新用户快速上手和理解项目结构
- 为 AI 助手提供准确的项目上下文,提高协作效率
- 建立良好的文档规范,便于后续维护

## What Changes

- **新增 README.md**: 项目介绍、目录结构、快速开始指南、贡献指南
- **更新 CLAUDE.md**: 在 OpenSpec 指令基础上,增加项目特定的背景信息和约定
- **更新 AGENTS.md**: 在 OpenSpec 指令基础上,增加项目特定的背景信息和约定
- **更新 openspec/project.md**: 填写实际的项目目的、技术栈、约定和领域知识

**关键内容**:
- 项目背景: Claude Code 实践培训资源库
- 目录说明: reference/ (培训大纲)、claude-code-training-presentation/ (Web 演示)、openspec/ (规范管理)
- 快速开始: 如何查看培训材料、运行演示文稿
- 技术栈: Reveal.js、OpenSpec、Markdown
- 贡献指南: 如何更新培训内容和提交变更

## Impact

- **新增能力**: documentation (项目文档系统)
- **影响的文件**:
  - 新增: `README.md`
  - 修改: `CLAUDE.md`, `AGENTS.md`
  - 修改: `openspec/project.md`
- **受益方**:
  - 新用户/学习者: 能快速理解项目价值和使用方式
  - 贡献者: 了解如何参与项目改进
  - AI 助手: 获得准确的项目上下文,提供更好的协助
- **无破坏性变更**: 纯文档更新,不影响现有代码和功能
