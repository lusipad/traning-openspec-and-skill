/**
 * 终端演示组件
 * 用于展示命令与输出
 *
 * 使用示例:
 * <terminal-demo>
 *   <command>/clear</command>
 *   <output>Context cleared successfully</output>
 *   <command>npm install</command>
 *   <output>added 12 packages</output>
 * </terminal-demo>
 */

class TerminalDemo extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    const commandEls = Array.from(this.querySelectorAll('command'));
    const outputs = Array.from(this.querySelectorAll('output'));

    const getFallbackCommandText = (el) => {
      // 兼容部分浏览器将 <command> 视为 void 元素导致文本成为后续文本节点
      let node = el.nextSibling;
      while (node) {
        if (node.nodeType === Node.TEXT_NODE) {
          const t = String(node.textContent || '').trim();
          if (t) return t;
        }
        if (node.nodeType === Node.ELEMENT_NODE && node.tagName && node.tagName.toLowerCase() === 'output') {
          break;
        }
        node = node.nextSibling;
      }
      return '';
    };

    let content = '';

    for (let i = 0; i < Math.max(commandEls.length, outputs.length); i++) {
      if (commandEls[i]) {
        let commandText = (commandEls[i].textContent || '').trim();
        if (!commandText) commandText = getFallbackCommandText(commandEls[i]);
        content += `
          <div class="terminal-line">
            <span class="terminal-prompt">$</span>
            <span class="terminal-command">${this.escapeHtml(commandText)}</span>
          </div>
        `;
      }

      if (outputs[i]) {
        const outputText = (outputs[i].textContent || '').trim();
        content += `
          <div class="terminal-output">${this.escapeHtml(outputText)}</div>
        `;
      }
    }

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
          font-size: 0.9em;
        }

        .terminal-container {
          background: #1e1e1e;
          border: 1px solid #333;
          border-radius: 8px;
          padding: 20px;
          color: #d4d4d4;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
          overflow-x: auto;
        }

        .terminal-line {
          margin-bottom: 8px;
          display: flex;
          align-items: baseline;
        }

        .terminal-prompt {
          color: #4ec9b0;
          margin-right: 8px;
          font-weight: bold;
        }

        .terminal-command {
          color: #dcdcaa;
        }

        .terminal-output {
          color: #ce9178;
          margin-left: 20px;
          margin-bottom: 12px;
          white-space: pre-wrap;
          word-wrap: break-word;
        }
      </style>

      <div class="terminal-container">
        ${content}
      </div>
    `;
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

customElements.define('terminal-demo', TerminalDemo);

