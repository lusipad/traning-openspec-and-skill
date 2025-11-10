# 文档架构设计

## Context

这是一个 Claude Code 实践培训资源库,包含:
1. 培训大纲和参考资料 (reference/)
2. Web 交互式演示文稿 (claude-code-training-presentation/)
3. OpenSpec 规范管理系统 (openspec/)

目标用户:
- **学习者**: 想要学习 Claude Code 使用技巧
- **讲师**: 需要使用培训材料进行授课
- **贡献者**: 希望改进培训内容或提交新材料
- **AI 助手**: 需要项目上下文来协助开发

## Goals / Non-Goals

**Goals**:
- 提供清晰的项目介绍,在 30 秒内让新访客理解项目价值
- 说明目录结构和各部分用途
- 提供快速开始指南,帮助用户查看和使用培训材料
- 为 AI 助手提供准确的项目上下文(purpose, tech stack, conventions)

**Non-Goals**:
- 不重复 OpenSpec 的通用文档(已在 openspec/AGENTS.md 中)
- 不详细说明 Reveal.js 使用方法(应在演示文稿子目录的文档中)
- 不包含培训内容本身(已在 reference/ 和演示文稿中)

## Decisions

### 文档分层策略

采用分层文档结构,避免信息重复和混淆:

1. **README.md** (根目录)
   - 面向所有用户
   - 项目简介、目录说明、快速开始
   - 简洁(< 200 行)、易读性优先
   - 中文为主(项目受众主要为中文用户)

2. **CLAUDE.md / AGENTS.md** (根目录)
   - 面向 AI 助手
   - 保留 OpenSpec 管理的通用指令块 (<!-- OPENSPEC:START/END -->)
   - 在指令块外增加项目特定的背景信息
   - 提供项目类型、主要目标、特殊约定

3. **openspec/project.md**
   - 面向 AI 助手和开发者
   - 详细的项目约定、技术栈、架构模式
   - 包含 OpenSpec 需要的所有上下文信息
   - 用于指导 AI 在创建变更提案时理解项目约束

**理由**:
- 分层结构避免内容重复维护
- README 关注人类可读性,CLAUDE.md/project.md 关注 AI 可操作性
- OpenSpec 管理的块保持不变,确保工具兼容性

### 内容组织原则

**倒金字塔结构**:
- 最重要信息在前(项目是什么、有什么用)
- 次要信息在后(详细说明、贡献指南)

**最小惊讶原则**:
- 标准 README 结构: About → Features → Quick Start → Contributing
- 遵循 GitHub 和开源社区常见惯例

**视觉可扫描性**:
- 使用 emoji 图标帮助快速定位章节(可选)
- 使用列表和代码块增强可读性
- 避免大段文字,使用小标题分割内容

### 技术细节

**Markdown 约定**:
- 标题层级: # (文档标题) → ## (主要章节) → ### (子章节)
- 代码块使用语言标识: \`\`\`bash, \`\`\`markdown
- 链接使用相对路径: `[演示文稿](./claude-code-training-presentation/)`

**OpenSpec 集成**:
- CLAUDE.md 保持 `<!-- OPENSPEC:START -->` 管理块不变
- 在管理块外添加自定义内容
- 使用 Markdown 注释分隔管理块和自定义内容

## Risks / Trade-offs

**风险: 文档过时**
- 缓解措施:
  - 在 README 中保持简洁,只说明稳定的核心信息
  - 详细信息链接到子目录的文档(单一来源)
  - 在 CONTRIBUTING 中说明文档更新流程

**风险: 中英文混合可能影响国际协作**
- 接受: 项目主要面向中文用户(培训材料为中文)
- 缓解: 可以在未来需要时添加英文版本

**权衡: README 详细度 vs 简洁性**
- 选择简洁性优先
- 理由: 快速传达核心价值比详尽说明更重要
- 详细信息链接到子目录或 Wiki

## Migration Plan

这是新增文档,无需迁移。

**实施步骤**:
1. 创建 README.md 草稿
2. 更新 CLAUDE.md 和 AGENTS.md(在 OpenSpec 块外添加内容)
3. 填写 openspec/project.md 模板
4. Review 确保信息一致性
5. 提交并合并到主分支

**验证**:
- 新用户测试: 让不熟悉项目的人阅读 README,确认能在 1 分钟内理解项目
- AI 助手测试: 使用 Claude Code 读取文档,确认能准确理解项目上下文
- 格式检查: 确保 Markdown 渲染正确,链接有效

## Open Questions

无待解决问题。
