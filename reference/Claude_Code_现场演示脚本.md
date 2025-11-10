# Claude Code 培训 - 现场演示脚本

**目标**: 提供清晰的演示步骤，确保培训效果  
**时长**: 15 分钟（可根据实际调整）  
**准备**: 提前 30 分钟测试所有演示

---

## 演示前准备检查清单

### 环境检查
- [ ] Claude Code 已安装并登录
- [ ] OpenSpec CLI 已安装 (`openspec --version`)
- [ ] 演示项目已准备（见下方）
- [ ] 终端字体大小调整到适合投影（16-18pt）
- [ ] 关闭无关应用和通知
- [ ] 准备好备用演示录屏（以防网络问题）

### 演示项目准备
```bash
# 创建演示项目
mkdir claude-code-demo
cd claude-code-demo

# 初始化 git
git init
git config user.name "Demo User"
git config user.email "demo@example.com"

# 创建基本文件结构
mkdir -p src tests docs
touch src/app.py tests/test_app.py README.md

# 初始化 OpenSpec
openspec init
# 选择: Claude Code

# 创建 CLAUDE.md
cat > CLAUDE.md << 'EOF'
# Demo Project

## Python
- Use pytest for testing
- Test command: `pytest tests/ -v`
- Always add docstrings

## Git
- Commit messages: type(scope): message
- Example: feat(auth): add login endpoint
EOF

# 创建简单的初始代码
cat > src/app.py << 'EOF'
def hello(name):
    """Return greeting message."""
    return f"Hello, {name}!"

if __name__ == "__main__":
    print(hello("World"))
EOF

cat > tests/test_app.py << 'EOF'
from src.app import hello

def test_hello():
    assert hello("World") == "Hello, World!"
EOF

# 初始提交
git add .
git commit -m "chore: initial commit"
```

---

## 演示 1: 文档记忆法（8 分钟）

### 演示目标
展示如何在大型任务中管理上下文，保持智能体的工作连续性

### 场景设置
"现在我们要进行一个复杂的重构任务，将单文件应用拆分为模块化结构"

### 步骤 1: 启动 Claude Code（1 分钟）
```bash
claude
```

**对观众说**: "我们先启动 Claude Code，这是一个交互式 CLI 界面"

### 步骤 2: 让 Claude 制定计划（2 分钟）
**输入提示**:
```
我需要将 src/app.py 重构为模块化结构。
请制定一个详细的重构计划，并将其保存到 docs/refactor-plan.md 文件中。

计划应包括:
1. 目标模块结构
2. 每个模块的职责
3. 实施步骤
4. 验证方法
```

**对观众说**: 
"注意，我们要求 Claude 把计划写入文件，这是'文档记忆法'的关键第一步"

**等待 Claude 响应并创建文件**

### 步骤 3: 查看生成的计划（1 分钟）
```bash
cat docs/refactor-plan.md
```

**对观众说**: 
"Claude 生成了详细的计划。现在假设我们已经完成了前两步..."

### 步骤 4: 模拟中途重启（1 分钟）
**输入命令**:
```
/context
```

**对观众说**: 
"看，上下文已经使用了不少。如果这是个大项目，token 会很快耗尽。现在我们演示如何清除并恢复。"

```
/clear
```

**对观众说**: "上下文已清除，但计划保存在文件中"

### 步骤 5: 从计划恢复工作（2 分钟）
**输入提示**:
```
请读取 docs/refactor-plan.md 文件，
我们已经完成了步骤 1 和 2。
现在请继续执行步骤 3：创建 utils 模块。

完成后，请更新 refactor-plan.md 标记步骤 3 为已完成。
```

**对观众说**: 
"这就是文档记忆法的威力 - Claude 从文件中恢复上下文，知道从哪里继续"

**等待 Claude 完成**

### 步骤 6: 验证结果（1 分钟）
```bash
cat docs/refactor-plan.md
```

**对观众说**: 
"计划文件已更新，步骤 3 标记为完成。这个方法可以处理任意长的任务，不受 200k token 限制"

### 关键要点总结
**对观众说**:
"文档记忆法的三个关键点：
1. 让 Claude 写计划到文件
2. 使用 /clear 管理上下文
3. 从文件恢复继续工作"

---

## 演示 2: OpenSpec 完整工作流（7 分钟）

### 演示目标
展示从提案到实施到归档的完整 OpenSpec 流程

### 步骤 1: 创建提案（2 分钟）
**输入提示**:
```
/openspec:proposal add-user-validation

我们需要为用户输入添加验证功能。
验证规则：
- 名称不能为空
- 名称长度 2-50 字符
- 只允许字母、数字和空格
```

**等待 Claude 生成提案文件**

**对观众说**: 
"Claude 自动创建了三个文件：
- proposal.md: 描述为什么和做什么
- tasks.md: 实施清单
- specs/validation/spec.md: 规范和验收条件"

### 步骤 2: 查看生成的文件（1 分钟）
```bash
# 列出变更
openspec list

# 查看提案详情
openspec show add-user-validation
```

**对观众说**: 
"OpenSpec 提供了清晰的变更管理。现在我们查看规范..."

```bash
cat openspec/changes/add-user-validation/specs/validation/spec.md
```

**对观众说**: 
"注意规范的结构 - 使用场景描述预期行为，这让 AI 和人类都能理解"

### 步骤 3: 验证提案（1 分钟）
```bash
openspec validate add-user-validation --strict
```

**对观众说**: 
"验证通过！如果有格式错误，这里会显示详细的错误信息"

### 步骤 4: 实施变更（2 分钟）
**输入提示**:
```
/openspec:apply add-user-validation
```

**等待 Claude 实施**

**对观众说**: 
"Claude 按照任务清单逐步实施：
1. 先实现验证逻辑
2. 然后添加测试
3. 最后更新文档

这确保了有序和完整的实现"

### 步骤 5: 归档变更（1 分钟）
```bash
# 运行测试确保通过
pytest tests/ -v
```

**输入提示**:
```
/openspec:archive
```

**对观众说**: 
"归档后，规范会合并到主规范文件中，变更移到 archive/ 目录。这形成了项目的知识库"

```bash
# 查看归档结果
ls openspec/archive/
openspec view
```

### 关键要点总结
**对观众说**:
"OpenSpec 的价值在于：
1. 规范先行，减少返工
2. 结构化流程，易于审计
3. 积累项目知识，便于 AI 理解
4. 多工具兼容，团队协作友好"

---

## 演示 3: CLAUDE.md 实战（可选，5 分钟）

### 演示目标
展示 CLAUDE.md 如何指导智能体行为

### 步骤 1: 故意犯错（1 分钟）
**删除 CLAUDE.md 中的测试约定**

**输入提示**:
```
请为 src/app.py 中的 hello 函数添加一个新参数 greeting_type
```

**对观众说**: 
"注意 Claude 可能不会自动添加测试，或者测试格式不规范"

### 步骤 2: 更新 CLAUDE.md（2 分钟）
```bash
# 编辑 CLAUDE.md
cat >> CLAUDE.md << 'EOF'

## Testing Rules
- MUST write tests for all new functions
- Test file naming: test_<module>.py
- Use pytest fixtures for setup
- Test coverage must be > 80%

## Common Mistakes to Avoid
- Never modify function signature without updating tests
- Always run tests before committing
EOF
```

**对观众说**: 
"我们更新 CLAUDE.md，明确测试要求"

### 步骤 3: 重新尝试（1 分钟）
**新建会话或 /clear**

**输入相同提示**:
```
请为 src/app.py 中的 hello 函数添加一个新参数 greeting_type
```

**对观众说**: 
"现在 Claude 会：
1. 修改函数
2. 自动更新测试
3. 遵循测试约定
这就是 CLAUDE.md 的作用 - 编码项目的最佳实践"

### 步骤 4: 展示错误示例（1 分钟）
**展示一个常见反模式**

**在屏幕上显示错误示例**:
```markdown
❌ 错误的 CLAUDE.md:

## API Documentation
@docs/api.md  <- 这会嵌入整个文件！

## Rules
Never use requests library  <- 没有替代方案
```

**对观众说**: 
"这两个是最常见的错误：
1. 用 @ 引用会浪费大量 token
2. 只说 never 会让智能体卡住"

**显示正确示例**:
```markdown
✅ 正确的 CLAUDE.md:

## API Documentation
For complex API usage or FooBarError, see docs/api.md

## Rules
Never use requests library, use httpx instead
httpx provides better async support and type hints
```

---

## 演示意外情况处理

### 如果网络延迟
**对观众说**: 
"Claude 正在思考...（利用这个时间）让我解释一下它在做什么..."
- 解释当前步骤的原理
- 回答观众可能的问题
- 展示准备好的备用截图

### 如果出现错误
**保持冷静，利用教学机会**:
"很好！这恰好是个学习机会。当遇到这种错误时..."
- 解释错误原因
- 演示如何 debug
- 展示如何将错误模式加入 CLAUDE.md

### 如果演示失败
**使用备用方案**:
1. 切换到预录的演示视频
2. 使用准备好的截图讲解
3. 直接展示最终结果文件

---

## 演示后的互动环节

### 提问引导
**对观众说**: 
"现在大家可以提问。常见问题包括：
- 如何在实际项目中开始使用？
- 遇到 XX 情况怎么办？
- 与 Cursor 的区别？"

### 鼓励动手尝试
**对观众说**: 
"演示项目的代码我会分享给大家。建议：
1. 今晚就试试文档记忆法
2. 明天开始为项目写 CLAUDE.md
3. 本周尝试 OpenSpec 管理一个小功能"

---

## 演示技巧清单

### 讲解节奏
- [ ] 不要只是操作，要边做边解释
- [ ] 每个步骤说明"为什么"而不只是"怎么做"
- [ ] 给观众反应时间，不要操作太快
- [ ] 关键操作重复展示或放大显示

### 互动技巧
- [ ] 在等待 Claude 响应时问问题
- [ ] 邀请观众猜测下一步会发生什么
- [ ] 鼓励观众记录关键命令
- [ ] 重复观众的问题让所有人都听到

### 时间控制
- [ ] 每个演示预留 1-2 分钟缓冲
- [ ] 如果超时，跳过非关键步骤
- [ ] 准备好"快进"版本（展示已完成的结果）

### 突出重点
- [ ] 使用醒目的颜色高亮关键输出
- [ ] 用鼠标指针或激光笔引导注意力
- [ ] 关键命令/文件提前准备在文本文件中复制

---

## 演示后清理

### 保存演示材料
```bash
# 保存演示项目
cd ..
tar -czf claude-code-demo.tar.gz claude-code-demo/

# 保存演示历史
cp -r ~/.claude/projects/<demo-session> demo-history/
```

### 准备分享
- [ ] 整理演示项目代码
- [ ] 记录学员提出的问题
- [ ] 准备 FAQ 文档
- [ ] 发送后续学习资料

---

## 应急预案

### 预案 A: 网络完全不可用
1. 使用预录视频
2. 准备离线文档和截图
3. 讲解原理和最佳实践
4. 安排会后在线答疑

### 预案 B: Claude 响应异常慢
1. 切换到较简单的演示
2. 利用等待时间讲解理论
3. 展示预先准备的结果
4. 强调这不常见，正常情况很快

### 预案 C: 演示项目损坏
1. 有备份项目（至少 2 份）
2. 准备在新项目中快速重建
3. 或直接使用真实项目演示

---

## 演示脚本使用建议

### 提前练习
- 至少完整练习 2 遍
- 测试所有关键路径
- 准备备用方案
- 计时确保在预定时间内

### 灵活调整
- 根据观众反应调整节奏
- 根据时间调整演示深度
- 根据问题临时增加演示
- 准备好跳过非核心内容

### 录制备份
- 提前录制完整演示
- 每个关键步骤截图
- 准备好最终结果文件
- 以防现场出现技术问题

---

**演示准备时间建议**: 培训前 1 天完成所有准备和测试  
**最后检查**: 培训前 30 分钟再次验证所有环境

**祝演示顺利！** 🎉
