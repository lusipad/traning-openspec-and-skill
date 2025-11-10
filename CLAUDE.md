<!-- OPENSPEC:START -->
# OpenSpec Instructions

These instructions are for AI assistants working in this project.

Always open `@/openspec/AGENTS.md` when the request:
- Mentions planning or proposals (words like proposal, spec, change, plan)
- Introduces new capabilities, breaking changes, architecture shifts, or big performance/security work
- Sounds ambiguous and you need the authoritative spec before coding

Use `@/openspec/AGENTS.md` to learn:
- How to create and apply change proposals
- Spec format and conventions
- Project structure and guidelines

Keep this managed block so 'openspec update' can refresh the instructions.

<!-- OPENSPEC:END -->

---

<!-- 项目特定上下文 -->

## 项目背景

这是一个 **Claude Code 实践培训资源库**,为企业研发团队提供高质量的 AI 辅助编程培训材料。

### 项目类型

培训资源库项目,包含:
- 培训大纲和参考文档
- 基于 Reveal.js 的交互式演示文稿系统
- 使用 OpenSpec 管理的规范化开发流程

### 主要目标

- 提供完整、可复用的 Claude Code 培训材料
- 帮助研发团队快速掌握 AI 辅助编程最佳实践
- 通过规范化管理确保内容质量和可维护性

### 技术栈

- **演示系统**: Reveal.js + Vite
- **文档格式**: Markdown
- **规范管理**: OpenSpec
- **代码高亮**: highlight.js

### 关键约定

- **语言**: 所有培训内容使用中文(面向中文用户)
- **简洁优先**: 实践导向,避免过度理论化
- **规范管理**: 新功能通过 OpenSpec 提案流程,Bug 修复可直接提交
- **模块化**: 培训内容按章节组织,便于独立使用和更新

### 目录结构

- `reference/` - 培训大纲、速查卡、演示脚本
- `claude-code-training-presentation/` - Web 演示文稿系统
- `openspec/` - OpenSpec 规范和变更管理
- `.claude/` - Claude Code 工作区配置