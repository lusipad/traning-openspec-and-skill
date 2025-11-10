import Reveal from 'reveal.js';
import Highlight from 'reveal.js/plugin/highlight/highlight.esm.js';
import Notes from 'reveal.js/plugin/notes/notes.esm.js';
import { loadSlides } from './utils/slide-loader.js';

// 导入自定义组件
import './components/terminal-demo.js';
import './components/code-editor-demo.js';
import './components/comparison-table.js';

// 使用 IIFE 避免 top-level await 以兼容构建目标
(async () => {
// 加载所有幻灯片
await loadSlides();

// 初始化 Reveal.js
Reveal.initialize({
  // 基本配置
  width: 1280,
  height: 720,
  margin: 0.1,
  minScale: 0.2,
  maxScale: 2.0,

  // 控制选项
  controls: true,
  progress: true,
  center: true,
  hash: true,
  slideNumber: 'c/t',

  // 过渡效果
  transition: 'slide', // none/fade/slide/convex/concave/zoom
  transitionSpeed: 'default', // default/fast/slow

  // 键盘导航
  keyboard: true,
  overview: true,
  touch: true,
  loop: false,
  rtl: false,
  shuffle: false,
  fragments: true,

  // 代码高亮配置
  highlight: {
    beforeHighlight: (hljs) => {
      // 可以在这里注册自定义语言或配置
    }
  },

  // 加载插件
  plugins: [Highlight, Notes]
});

// 在 Reveal 就绪后，对超出设计高度的幻灯片做自适应缩放
function fitOverflowSlides() {
  const config = Reveal.getConfig();
  const designHeight = config.height || 720;
  const designWidth = config.width || 1280;

  const sections = document.querySelectorAll('.reveal .slides section');
  sections.forEach((section) => {
    // 跳过分段（如垂直子幻灯片容器）且避免重复包裹
    if (section.classList.contains('stack')) return;

    let wrapper = section.querySelector(':scope > .fit-wrapper');
    if (!wrapper) {
      wrapper = document.createElement('div');
      wrapper.className = 'fit-wrapper';
      // 将 notes 之外的节点移入 wrapper
      const children = Array.from(section.children).filter((el) => el.tagName.toLowerCase() !== 'aside');
      children.forEach((el) => wrapper.appendChild(el));
      section.prepend(wrapper);
    }

    // 复位以测量自然高度
    wrapper.style.transform = '';
    wrapper.style.transformOrigin = '';
    wrapper.style.width = '';

    const contentHeight = wrapper.scrollHeight;
    const contentWidth = Math.max(wrapper.scrollWidth, designWidth);

    // 仅在高度或宽度明显超出设计尺寸时收缩
    const scaleH = (designHeight * 0.92) / contentHeight;
    const scaleW = (designWidth * 0.96) / contentWidth;
    let scale = Math.min(1, scaleH, scaleW);

    // 限制最小缩放，避免过小；如仍超出由 Reveal 的整体缩放承担
    scale = Math.max(scale, 0.72);

    if (scale < 0.999) {
      wrapper.style.transform = `scale(${scale})`;
      wrapper.style.transformOrigin = 'top left';
      wrapper.style.width = `${100 / scale}%`;
    }
  });
}

Reveal.on('ready', fitOverflowSlides);
Reveal.on('slidechanged', fitOverflowSlides);
window.addEventListener('resize', fitOverflowSlides);

// 打印 PDF 模式检测
if (window.location.search.match(/print-pdf/gi)) {
  document.body.classList.add('print-pdf');
}

})();

console.log('Claude Code 培训演示系统已加载');
console.log('快捷键提示:');
console.log('  s - 打开演讲者备注视图');
console.log('  f - 全屏模式');
console.log('  o/Esc - 概览模式');
console.log('  ? - 显示帮助');
