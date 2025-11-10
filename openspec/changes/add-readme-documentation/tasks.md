# Implementation Tasks

## 1. Create README.md

- [ ] 1.1 创建 README.md 文件框架(标题、简介)
- [ ] 1.2 编写项目背景和目标章节
- [ ] 1.3 编写目录结构说明(reference/, claude-code-training-presentation/, openspec/, .claude/)
- [ ] 1.4 编写快速开始指南(查看培训材料、运行演示文稿、导出 PDF)
- [ ] 1.5 编写贡献指南(Issue、PR、OpenSpec 工作流)
- [ ] 1.6 添加技术栈和许可证信息
- [ ] 1.7 验证 Markdown 格式和链接有效性

## 2. Update CLAUDE.md

- [ ] 2.1 保留现有 OpenSpec 管理块(`<!-- OPENSPEC:START -->` 到 `<!-- OPENSPEC:END -->`)
- [ ] 2.2 在管理块外添加项目背景章节
- [ ] 2.3 说明项目类型(Claude Code 实践培训资源库)
- [ ] 2.4 说明主要目标和关键约定
- [ ] 2.5 列出技术栈概述
- [ ] 2.6 验证文件格式,确保不影响 OpenSpec 工具识别

## 3. Update AGENTS.md

- [ ] 3.1 保留现有 OpenSpec 管理块
- [ ] 3.2 在管理块外添加与 CLAUDE.md 一致的项目背景
- [ ] 3.3 确保两个文件内容保持同步
- [ ] 3.4 验证文件格式

## 4. Update openspec/project.md

- [ ] 4.1 填写 Purpose 章节(项目目的和目标)
- [ ] 4.2 填写 Tech Stack 章节(Reveal.js, Vite, OpenSpec, Markdown, highlight.js)
- [ ] 4.3 填写 Project Conventions 章节:
  - [ ] Code Style(中文注释、简洁优先)
  - [ ] Architecture Patterns(模块化、单一职责)
  - [ ] Git Workflow(OpenSpec 变更提案流程)
  - [ ] Testing Strategy(手动测试)
- [ ] 4.4 填写 Domain Context 章节(Claude Code 培训领域知识)
- [ ] 4.5 填写 Important Constraints 章节(如有)
- [ ] 4.6 填写 External Dependencies 章节(Reveal.js 文档、OpenSpec、Claude Code 官方文档)

## 5. Validation and Review

- [ ] 5.1 验证所有文档 Markdown 格式正确
- [ ] 5.2 验证所有链接有效(相对路径正确)
- [ ] 5.3 确保文档信息一致,无矛盾
- [ ] 5.4 请新用户测试 README 可读性(如可行)
- [ ] 5.5 使用 AI 助手读取 CLAUDE.md 和 project.md,确认上下文准确
- [ ] 5.6 运行 OpenSpec 验证命令(如可用)

## Notes

- 所有文档使用中文撰写(项目主要面向中文用户)
- 保持 README 简洁(<300 行),详细信息链接到子目录
- 确保 OpenSpec 管理块不被修改,保持工具兼容性
- 完成后提交 PR 到功能分支
