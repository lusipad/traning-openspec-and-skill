# Claude Code 实践速查卡

**目标**: 培训后快速查阅的实战指南  
**适用**: 日常开发中遇到问题时参考

---

## 🎯 核心认知

### Claude Code 是什么？
- ❌ **不是**: 代码补全工具
- ✅ **是**: 通用智能体框架
- 💡 **能做**: 编码、分析、规划、自动化任何任务

### 黄金原则
> "让智能体编写代码来生产产物，而不是直接生成产物"

---

## 📚 上下文管理速查

### 问题症状
- 响应变慢、重复内容
- `/context` 显示接近 200k
- 智能体"忘记"早期对话

### 三种解决方案

#### 1️⃣ 简单重启（小任务）
```bash
/clear
/catchup  # 自定义命令：读取当前分支修改
```
**适用**: 快速任务，上下文简单

#### 2️⃣ 文档记忆法（大任务）⭐
```
步骤 1: 让 Claude 写计划到 plan.md
步骤 2: /clear
步骤 3: "读取 plan.md 并继续第 X 步"
步骤 4: 完成后更新 plan.md
步骤 5: 重复 2-4
```
**适用**: 复杂重构、大型功能

#### 3️⃣ 避免使用
```bash
/compact  # 不可靠，少用
```

### 检查上下文
```bash
/context  # 至少在会话中期运行一次
```

---

## 📄 CLAUDE.md 最佳实践

### 核心定位
> 高层次精选指引，不是全面手册

### 四大原则

#### 1. 从约束规则开始
```markdown
❌ 避免: 详尽的功能说明
✅ 推荐: Claude 容易出错的地方
```

#### 2. 不要 @ 引用文档
```markdown
❌ 错误:
@docs/api.md  # 每次嵌入整个文件

✅ 正确:
遇到 FooBarError 或复杂用法时，参见 docs/api.md
```

#### 3. 总是提供替代方案
```markdown
❌ 错误:
绝不使用 --foo-bar

✅ 正确:
绝不使用 --foo-bar，改用 --baz
因为 --baz 更安全且性能更好
```

#### 4. 用作改进驱动力
```markdown
命令复杂？
→ 写 bash 包装器
→ 在 CLAUDE.md 中记录包装器
→ 保持精简
```

### 模板示例
```markdown
# 项目名称

## Python
- 总是使用 pytest 测试
- 测试命令: `pytest tests/ -v`
- 绝不修改 __init__.py，改用 py.typed

## 内部 CLI 工具
- 构建: `./build.sh`
- 部署: `./deploy.sh --env=staging`
- 遇到权限错误，参见 docs/troubleshooting.md

## 编码规范
- 使用 4 空格缩进
- 行长 < 100 字符
- 遵循 Google Python Style Guide
```

---

## 🔧 高级功能速查

### Hooks（强制规则）

#### 提交时阻塞（推荐）
```python
# PreToolUse Hook 示例
if tool == "Bash" and "git commit" in command:
    if not os.path.exists("/tmp/agent-pre-commit-pass"):
        raise Exception("测试未通过，不能提交")
```

#### 提示钩子
- 非阻塞
- 温和提醒
- 不中断流程

#### ❌ 避免
- 写入时阻塞（Edit/Write）
- 会让智能体迷惑

### Skills vs MCP

#### Skills（优先使用）
```markdown
✅ 适用场景:
- 提供模板/脚本/资产
- 无状态工具
- CLI 集成

📁 提供内容:
- SKILL.md (说明文档)
- 辅助脚本
- 模板文件
- 资产文件
```

#### MCP（有限使用）
```markdown
✅ 适用场景:
- 有状态环境（如 Playwright）
- 安全网关
- 认证管理

✅ 正确设计:
download_raw_data(filters)
take_sensitive_action(args)
execute_code_in_environment(code)

❌ 避免:
read_thing_a()
read_thing_b()
update_thing_c()
... 20+ 个工具
```

### 工具映射黄金法则
> **工具应映射 UI，而非 API**

#### 案例：Slack 集成
```markdown
❌ 错误（3 次调用）:
1. load_conversation() → 返回 ID
2. turn_user_id_to_name()
3. turn_channel_id_to_name()

✅ 正确（1 次调用）:
get_conversation_rendered()
→ 返回完整渲染的对话（包含名称）
```

### 子代理使用建议
```markdown
❌ 不推荐: 自定义子代理
   - 限制上下文访问
   - 僵化工作流

✅ 推荐: Task(...) 功能
   - 给主代理完整上下文
   - 动态管理任务委托
   - "主-克隆"模式
```

---

## 🏗️ 团队协作工具

### OpenSpec 工作流

#### 1. 创建提案
```bash
/openspec:proposal add-feature-name

生成文件:
- proposal.md    # 为什么和什么
- tasks.md       # 实施清单
- specs/*.md     # 规范增量
```

#### 2. 验证提案
```bash
openspec validate add-feature-name --strict

# 修复所有验证错误
```

#### 3. 实施变更
```bash
/openspec:apply add-feature-name

# 按依赖链实施:
# 后端 → API → 测试 → UI
```

#### 4. 归档变更
```bash
/openspec:archive

# 合并到规范
# 形成项目知识库
```

### GitHub Actions

#### 基本设置
```yaml
name: Claude Code PR
on:
  issue_comment:
    types: [created]

jobs:
  claude-code:
    runs-on: ubuntu-latest
    steps:
      - uses: anthropics/claude-code-action@v1
        with:
          prompt: ${{ github.event.comment.body }}
```

#### 持续改进
```bash
# 分析历史日志
query-claude-gha-logs --since 5d | \
  claude -p "分析卡住的地方并修复"
```

### 历史挖掘
```bash
# 恢复旧会话
claude --resume

# 查看项目历史
ls ~/.claude/projects/

# 元分析（自定义脚本）
analyze-claude-history.py
```

---

## 🎨 最佳实践清单

### ✅ 应该做

#### 简单性优先
```
问题 → 单次调用？
      ↓
      简单循环？
      ↓
      智能体工作流？
      ↓
      多智能体
```

#### 定期检查
- [ ] 每会话运行一次 `/context`
- [ ] 定期审查 CLAUDE.md
- [ ] 每月审查 GHA 日志

#### 换位思考
- [ ] 读取智能体看到的原始日志
- [ ] 问："只看这些，我能解决吗？"
- [ ] 确保一次性提供完整信息

### ❌ 避免做

#### 反模式
- ❌ 过度依赖 `/compact`
- ❌ 用 `@` 引用大文档
- ❌ 创建复杂的斜杠命令清单
- ❌ 构建 API 镜像式 MCP
- ❌ 写入时阻塞 Hook

---

## 🚀 快速故障排除

### 问题：智能体响应变慢
```
1. 运行 /context 检查 token 使用
2. 如接近上限 → 使用文档记忆法
3. 检查 CLAUDE.md 是否过大
```

### 问题：智能体重复出错
```
1. 将错误模式加入 CLAUDE.md
2. 考虑添加 Hook 强制验证
3. 提供更明确的约束和示例
```

### 问题：上下文混乱
```
1. /clear 清除状态
2. 使用 /catchup 或文档记忆法恢复
3. 确保关键信息在 CLAUDE.md 中
```

### 问题：Token 消耗过快
```
1. 精简 CLAUDE.md
2. 不要 @ 引用大文档
3. 使用子代理隔离繁重任务
4. 企业考虑按使用量付费
```

### 问题：团队实践不统一
```
1. 严格维护 CLAUDE.md
2. 定期审查 GHA 日志
3. 建立代码审查检查点
4. 每月分享最佳实践
```

---

## 📖 常用命令速查

### 基本命令
```bash
# 继续上次会话
claude --continue

# 恢复旧会话
claude --resume

# 查看上下文使用
/context

# 清除上下文
/clear

# 查看帮助
/help
```

### OpenSpec 命令
```bash
# 初始化
openspec init

# 列出变更
openspec list

# 显示变更详情
openspec show <change-id>

# 验证变更
openspec validate <change-id> --strict

# 查看规范
openspec view
```

### 自定义命令示例
```bash
# 在 settings.json 中配置
{
  "customSlashCommands": {
    "/catchup": "Read all modified files in the current git branch",
    "/pr": "Clean up code, stage changes, and prepare pull request"
  }
}
```

---

## 🔗 常用资源

### 官方文档
- Claude Code: https://docs.claude.com/en/docs/claude-code
- API 文档: https://docs.anthropic.com
- 社区: https://discord.gg/anthropic

### 配置文件位置
```
~/.claude/                  # 主配置目录
  ├── settings.json         # 全局设置
  ├── projects/             # 项目历史
  └── skills/               # 技能文件
```

### 项目结构
```
your-project/
  ├── CLAUDE.md             # 智能体宪法
  ├── AGENTS.md             # 多工具兼容
  └── openspec/             # OpenSpec 结构
      ├── changes/          # 提议的变更
      ├── specs/            # 已构建规范
      └── archive/          # 已完成变更
```

---

## 💡 立即行动清单

### 本周开始（基础）
- [ ] 检查/创建项目 CLAUDE.md
- [ ] 配置 `/catchup` 自定义命令
- [ ] 尝试"文档记忆法"处理一个任务

### 本月实践（进阶）
- [ ] 使用 OpenSpec 管理一个新功能
- [ ] 审查 `~/.claude/projects/` 历史
- [ ] 将常见错误加入 CLAUDE.md

### 持续改进（长期）
- [ ] 每月审查 CLAUDE.md 精简度
- [ ] 定期分析 GHA 日志（如使用）
- [ ] 建立团队最佳实践文档库
- [ ] 参与社区分享经验

---

## 📞 获取帮助

### 内部资源
- 技术分享频道: [填写]
- 每月实践交流会: [填写]
- 内部文档库: [填写]

### 外部支持
- Anthropic Discord
- GitHub Discussions
- Stack Overflow (`claude-code` 标签)

---

**最后更新**: [培训日期]  
**版本**: v1.0  
**讲师**: [讲师姓名]

---

## 📝 个人笔记空间

_在培训中记录你的想法和问题：_

<空白区域供学员记录>

---

## ⭐ 关键要点回顾

**5 个核心认知**:
1. Claude Code = 通用智能体框架
2. 上下文管理 = 成败关键
3. 工具映射 UI > 映射 API
4. 简单优先，按需复杂
5. 团队基础设施，不只是个人工具

**记住这句话**:
> "让智能体编写代码来生产产物，而不是直接生成产物"

---

_打印此卡片，贴在显示器旁边 🖥️_
