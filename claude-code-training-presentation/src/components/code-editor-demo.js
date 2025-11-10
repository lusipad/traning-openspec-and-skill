/**
 * 代码编辑器演示组件
 * 模拟 VS Code 风格的代码编辑器
 *
 * 使用示例:
 * <code-editor-demo filename="app.js" highlight="3-5">
 *   function hello() {
 *     console.log("Hello World");
 *     return true;
 *   }
 * </code-editor-demo>
 */

class CodeEditorDemo extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    const filename = this.getAttribute('filename') || 'untitled';
    const language = this.getAttribute('language') || 'javascript';
    const highlightAttr = this.getAttribute('highlight');
    const code = this.textContent.trim();

    // 解析高亮行范围(例如 "3-5" 或 "2,4,6")
    const highlightLines = this.parseHighlightLines(highlightAttr);

    // 将代码分割成行
    const lines = code.split('\n');

    // 生成带行号的代码
    const codeLines = lines.map((line, index) => {
      const lineNumber = index + 1;
      const isHighlighted = highlightLines.includes(lineNumber);
      const highlightClass = isHighlighted ? 'highlighted' : '';

      return `
        <div class="code-line ${highlightClass}">
          <span class="line-number">${lineNumber}</span>
          <span class="line-content">${this.escapeHtml(line)}</span>
        </div>
      `;
    }).join('');

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
          font-size: 0.85em;
        }

        .editor-container {
          background: #1e1e1e;
          border: 1px solid #333;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
        }

        .editor-header {
          background: #2d2d30;
          padding: 8px 16px;
          border-bottom: 1px solid #333;
          display: flex;
          align-items: center;
        }

        .file-icon {
          width: 16px;
          height: 16px;
          margin-right: 8px;
          background: #569cd6;
          border-radius: 2px;
        }

        .filename {
          color: #cccccc;
          font-size: 0.9em;
        }

        .editor-content {
          padding: 12px 0;
          color: #d4d4d4;
          overflow-x: auto;
          max-height: 500px;
          overflow-y: auto;
        }

        .code-line {
          display: flex;
          padding: 2px 0;
          transition: background-color 0.2s;
        }

        .code-line:hover {
          background: #2a2d2e;
        }

        .code-line.highlighted {
          background: rgba(255, 255, 0, 0.1);
          border-left: 3px solid #ffd700;
        }

        .line-number {
          min-width: 40px;
          padding: 0 16px;
          text-align: right;
          color: #858585;
          user-select: none;
        }

        .line-content {
          flex: 1;
          padding-right: 16px;
          white-space: pre;
          color: #d4d4d4;
        }
      </style>

      <div class="editor-container">
        <div class="editor-header">
          <div class="file-icon"></div>
          <span class="filename">${this.escapeHtml(filename)}</span>
        </div>
        <div class="editor-content">
          ${codeLines}
        </div>
      </div>
    `;
  }

  parseHighlightLines(highlight) {
    if (!highlight) return [];

    const lines = [];

    // 支持 "3-5" 范围格式
    const rangeMatch = highlight.match(/(\d+)-(\d+)/);
    if (rangeMatch) {
      const start = parseInt(rangeMatch[1]);
      const end = parseInt(rangeMatch[2]);
      for (let i = start; i <= end; i++) {
        lines.push(i);
      }
      return lines;
    }

    // 支持 "2,4,6" 逗号分隔格式
    const parts = highlight.split(',').map(s => s.trim());
    parts.forEach(part => {
      const num = parseInt(part);
      if (!isNaN(num)) {
        lines.push(num);
      }
    });

    return lines;
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

customElements.define('code-editor-demo', CodeEditorDemo);
