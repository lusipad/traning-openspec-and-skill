/**
 * 对比表格组件
 * 用于展示两种方案的对比
 *
 * 使用示例:
 * <comparison-table>
 *   <header>
 *     <col>传统方式</col>
 *     <col>Claude Code 方式</col>
 *   </header>
 *   <row>
 *     <cell>手动编写代码</cell>
 *     <cell>AI 辅助生成</cell>
 *   </row>
 *   <row>
 *     <cell status="no">效率低</cell>
 *     <cell status="yes">效率高</cell>
 *   </row>
 * </comparison-table>
 */

class ComparisonTable extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    const header = this.querySelector('header');
    const rows = Array.from(this.querySelectorAll('row'));

    let headerHtml = '';
    if (header) {
      const cols = Array.from(header.querySelectorAll('col'));
      headerHtml = `
        <div class="table-header">
          ${cols.map(col => `<div class="header-cell">${this.escapeHtml(col.textContent.trim())}</div>`).join('')}
        </div>
      `;
    }

    const rowsHtml = rows.map(row => {
      const cells = Array.from(row.querySelectorAll('cell'));
      const cellsHtml = cells.map(cell => {
        const status = cell.getAttribute('status');
        const icon = this.getStatusIcon(status);
        const content = this.escapeHtml(cell.textContent.trim());
        return `<div class="table-cell">${icon}${content}</div>`;
      }).join('');
      return `<div class="table-row">${cellsHtml}</div>`;
    }).join('');

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Microsoft YaHei', sans-serif;
        }

        .table-container {
          border: 2px solid #444;
          border-radius: 8px;
          overflow: hidden;
          background: #2d2d30;
        }

        .table-header {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          background: #3c3c3f;
          border-bottom: 2px solid #444;
        }

        .header-cell {
          padding: 16px 20px;
          font-weight: bold;
          font-size: 1.1em;
          color: #569cd6;
          text-align: center;
          border-right: 1px solid #444;
        }

        .header-cell:last-child {
          border-right: none;
        }

        .table-row {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          border-bottom: 1px solid #444;
        }

        .table-row:last-child {
          border-bottom: none;
        }

        .table-row:hover {
          background: #3c3c3f;
        }

        .table-cell {
          padding: 16px 20px;
          color: #d4d4d4;
          border-right: 1px solid #444;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .table-cell:last-child {
          border-right: none;
        }

        .status-icon {
          font-size: 1.2em;
          flex-shrink: 0;
        }

        .status-yes {
          color: #4ec9b0;
        }

        .status-no {
          color: #f48771;
        }

        .status-partial {
          color: #dcdcaa;
        }

        @media (max-width: 768px) {
          .table-header,
          .table-row {
            grid-template-columns: 1fr;
          }

          .header-cell,
          .table-cell {
            border-right: none;
            border-bottom: 1px solid #444;
          }
        }
      </style>

      <div class="table-container">
        ${headerHtml}
        ${rowsHtml}
      </div>
    `;
  }

  getStatusIcon(status) {
    switch (status) {
      case 'yes':
        return '<span class="status-icon status-yes">✅</span>';
      case 'no':
        return '<span class="status-icon status-no">❌</span>';
      case 'partial':
        return '<span class="status-icon status-partial">⚠️</span>';
      default:
        return '';
    }
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

customElements.define('comparison-table', ComparisonTable);
