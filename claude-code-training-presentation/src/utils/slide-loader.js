/**
 * 幻灯片加载器
 * 按章节顺序动态加载所有幻灯片 HTML 片段
 */

// 定义所有幻灯片的加载顺序
const slideModules = [
  // 第1部分:开场 (3 张)
  { path: '/slides/01-opening/title.html', section: '01-opening' },
  { path: '/slides/01-opening/survey.html', section: '01-opening' },
  { path: '/slides/01-opening/agenda.html', section: '01-opening' },

  // 第2部分:核心认知重塑 (3 张)
  { path: '/slides/02-core-concepts/misconception.html', section: '02-core-concepts' },
  { path: '/slides/02-core-concepts/evolution.html', section: '02-core-concepts' },
  { path: '/slides/02-core-concepts/principle.html', section: '02-core-concepts' },

  // 第3部分:上下文管理实战 (6 张)
  { path: '/slides/03-context-management/token-crisis.html', section: '03-context-management' },
  { path: '/slides/03-context-management/strategies.html', section: '03-context-management' },
  { path: '/slides/03-context-management/doc-memory.html', section: '03-context-management' },
  { path: '/slides/03-context-management/claude-md-intro.html', section: '03-context-management' },
  { path: '/slides/03-context-management/claude-md-antipatterns.html', section: '03-context-management' },
  { path: '/slides/03-context-management/claude-md-enterprise.html', section: '03-context-management' },

  // 第4部分:高级功能应用 (9 张)
  { path: '/slides/04-advanced-features/hooks-intro.html', section: '04-advanced-features' },
  { path: '/slides/04-advanced-features/hooks-best-practices.html', section: '04-advanced-features' },
  { path: '/slides/04-advanced-features/skills-vs-mcp.html', section: '04-advanced-features' },
  { path: '/slides/04-advanced-features/mcp-correct-role.html', section: '04-advanced-features' },
  { path: '/slides/04-advanced-features/skills-advantages.html', section: '04-advanced-features' },
  { path: '/slides/04-advanced-features/golden-rule.html', section: '04-advanced-features' },
  { path: '/slides/04-advanced-features/slack-case.html', section: '04-advanced-features' },
  { path: '/slides/04-advanced-features/subagents.html', section: '04-advanced-features' },
  { path: '/slides/04-advanced-features/sdk.html', section: '04-advanced-features' },

  // 第5部分:团队工程化 (8 张)
  { path: '/slides/05-team-collaboration/gha-intro.html', section: '05-team-collaboration' },
  { path: '/slides/05-team-collaboration/gha-enterprise.html', section: '05-team-collaboration' },
  { path: '/slides/05-team-collaboration/gha-improvement.html', section: '05-team-collaboration' },
  { path: '/slides/05-team-collaboration/openspec-overview.html', section: '05-team-collaboration' },
  { path: '/slides/05-team-collaboration/openspec-value.html', section: '05-team-collaboration' },
  { path: '/slides/05-team-collaboration/openspec-structure.html', section: '05-team-collaboration' },
  { path: '/slides/05-team-collaboration/history-mining.html', section: '05-team-collaboration' },
  { path: '/slides/05-team-collaboration/settings.html', section: '05-team-collaboration' },

  // 第6部分:最佳实践 (5 张)
  { path: '/slides/06-best-practices/simplicity.html', section: '06-best-practices' },
  { path: '/slides/06-best-practices/slash-commands.html', section: '06-best-practices' },
  { path: '/slides/06-best-practices/multi-agent.html', section: '06-best-practices' },
  { path: '/slides/06-best-practices/empathy.html', section: '06-best-practices' },
  { path: '/slides/06-best-practices/summary.html', section: '06-best-practices' },

  // 第7部分:现场演示 (4 张)
  { path: '/slides/07-demo/demo-prep.html', section: '07-demo' },
  { path: '/slides/07-demo/demo-placeholder-1.html', section: '07-demo' },
  { path: '/slides/07-demo/demo-placeholder-2.html', section: '07-demo' },
  { path: '/slides/07-demo/demo-placeholder-3.html', section: '07-demo' },

  // 第8部分:Q&A (4 张)
  { path: '/slides/08-qa/faq.html', section: '08-qa' },
  { path: '/slides/08-qa/action-plan.html', section: '08-qa' },
  { path: '/slides/08-qa/resources.html', section: '08-qa' },
  { path: '/slides/08-qa/closing.html', section: '08-qa' }
];

/**
 * 加载单个幻灯片
 * @param {string} path - 幻灯片文件路径
 * @returns {Promise<string>} HTML 内容
 */
async function loadSlide(path) {
  try {
    const response = await fetch(path);
    if (!response.ok) {
      throw new Error(`Failed to load ${path}: ${response.statusText}`);
    }
    return await response.text();
  } catch (error) {
    console.error(`Error loading slide ${path}:`, error);
    return `<section><h2>加载失败</h2><p>无法加载幻灯片: ${path}</p></section>`;
  }
}

/**
 * 加载所有幻灯片
 */
export async function loadSlides() {
  const container = document.getElementById('slides-container');

  if (!container) {
    console.error('找不到幻灯片容器元素 #slides-container');
    return;
  }

  console.log(`开始加载 ${slideModules.length} 张幻灯片...`);

  // 并行加载所有幻灯片
  const slidePromises = slideModules.map(({ path }) => loadSlide(path));
  const slides = await Promise.all(slidePromises);

  // 将所有幻灯片插入容器
  slides.forEach((slideHtml, index) => {
    container.innerHTML += slideHtml;
  });

  console.log(`成功加载 ${slides.length} 张幻灯片`);

  // 验证幻灯片总数
  const totalSlides = container.querySelectorAll('section').length;
  console.log(`总幻灯片数: ${totalSlides}`);

  if (totalSlides !== 42) {
    console.warn(`警告: 预期 42 张幻灯片,实际加载了 ${totalSlides} 张`);
  }
}
