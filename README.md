# Claude Code 实践培训资源库

这是一个面向企业研发团队的 Claude Code 实践培训资源库,提供完整的培训材料、交互式演示文稿和参考文档。

## 项目简介

本项目为企业内部 Claude Code 培训提供高质量、开箱即用的培训资源,帮助研发团队快速掌握 AI 辅助编程的最佳实践。

**适用场景:**
- 企业内部技术培训
- 团队 Claude Code 上手指导
- AI 辅助编程实践演示
- 培训讲师参考资料

## 项目内容

### 📚 培训参考资料 (`reference/`)

包含培训大纲、速查卡、演示脚本等核心材料:

- **Claude_Code_实践培训大纲.md** - 90 分钟标准培训大纲
- **Claude_Code_实践速查卡.md** - 常用功能速查手册
- **Claude_Code_现场演示脚本.md** - 讲师演示操作脚本
- **Claude_Code_培训_PPT大纲.md** - 演示文稿内容大纲
- 行业研究报告和案例分析

### 🎨 交互式演示文稿 (`claude-code-training-presentation/`)

基于 Reveal.js 构建的 Web 演示系统,包含 42 张专业培训幻灯片:

- 代码语法高亮
- 演讲者备注视图
- PDF 导出功能
- 响应式设计

详细说明请查看 [演示文稿 README](./claude-code-training-presentation/README.md)

### 🔧 规范管理系统 (`openspec/`)

使用 OpenSpec 管理项目变更提案和功能规范:

- `openspec/specs/` - 当前已实现的功能规范
- `openspec/changes/` - 进行中的变更提案
- `openspec/changes/archive/` - 已完成的变更历史

### ⚙️ Claude Code 配置 (`.claude/`)

项目的 Claude Code 工作区配置,包含 Git 检查钩子等辅助工具。

## 快速开始

### 查看培训材料

直接浏览 `reference/` 目录下的 Markdown 文件:

```bash
# 查看培训大纲
cat reference/Claude_Code_实践培训大纲.md

# 查看速查卡
cat reference/Claude_Code_实践速查卡.md
```

### 运行演示文稿

进入演示文稿目录并启动开发服务器:

```bash
cd claude-code-training-presentation

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

访问 `http://localhost:5173` 查看演示文稿。

**演示文稿快捷键:**
- `→` / `Space` - 下一张
- `←` - 上一张
- `s` - 打开演讲者视图
- `o` / `Esc` - 概览模式
- `f` - 全屏模式

### 导出 PDF

```bash
cd claude-code-training-presentation

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

访问 `http://localhost:4173/?print-pdf`,然后使用浏览器打印功能(Ctrl+P)导出为 PDF。

## 技术栈

- **Reveal.js** - Web 演示文稿框架
- **Vite** - 现代化构建工具
- **OpenSpec** - 规范驱动开发工具
- **Markdown** - 文档格式
- **highlight.js** - 代码语法高亮

## 贡献指南

欢迎贡献培训内容、改进演示文稿或提交问题反馈!

### 提交问题

如果发现培训材料有误或有改进建议,请在 GitHub Issues 中提交。

### 提交代码

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/your-feature`)
3. 提交变更 (`git commit -m 'Add some feature'`)
4. 推送到分支 (`git push origin feature/your-feature`)
5. 创建 Pull Request

### OpenSpec 工作流

对于新功能或重大变更,请使用 OpenSpec 创建变更提案:

```bash
# 查看现有变更
openspec list

# 查看现有规范
openspec list --specs

# 创建新提案(参考 openspec/AGENTS.md)
```

详细的 OpenSpec 使用说明请查看 [openspec/AGENTS.md](./openspec/AGENTS.md)

### 文档更新

- **培训材料更新**: 直接编辑 `reference/` 下的 Markdown 文件
- **演示文稿更新**: 修改 `claude-code-training-presentation/slides/` 下的幻灯片
- **Bug 修复**: 可直接提交 PR
- **新功能**: 建议先创建 OpenSpec 提案

## 许可证

本项目内容供内部培训使用,请遵守相关使用规范。

## 联系方式

如有问题或建议,请通过以下方式联系:

- GitHub Issues: [提交问题](https://github.com/your-org/your-repo/issues)
- 项目维护者: [联系方式]

---

**项目维护**: 使用 OpenSpec 进行规范化管理 | **Claude Code**: AI 辅助开发
