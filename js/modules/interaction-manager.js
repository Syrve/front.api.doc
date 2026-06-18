'use strict';

const InteractionManager = {
  container: null,

  attachHandlers() {
    this.container = document.querySelector(CONFIG.SELECTORS.CONTAINER);
    if (!this.container) return;

    this.container.addEventListener('mouseenter', this.handleMouseEnter.bind(this), true);
    this.container.addEventListener('mouseleave', this.handleMouseLeave.bind(this), true);
  },

  handleMouseEnter(e) {
    const target = e.target;

    if (target.tagName === 'TD' && target.closest('tbody')) {
      this.highlightRow(target.closest('tr'));
    }

    if (target.tagName === 'TH' && target.closest('thead tr:nth-child(2)')) {
      this.highlightColumn(target);
    }
  },

  handleMouseLeave(e) {
    const target = e.target;

    if (target.tagName === 'TD' && target.closest('tbody')) {
      this.clearRowHighlight(target.closest('tr'));
    }

    if (target.tagName === 'TH' && target.closest('thead tr:nth-child(2)')) {
      this.clearColumnHighlight(target);
    }
  },

  highlightRow(row) {
    if (!row) return;

    row.classList.add(CONFIG.CLASSES.HIGHLIGHT);

    const cells = Array.from(row.cells);
    cells.forEach((cell, idx) => {
      if (idx > 0 && this.isActiveCell(cell)) {
        const header = this.getHeaderByIndex(idx - 1);
        if (header) {
          header.classList.add(CONFIG.CLASSES.HIGHLIGHT_COL);
        }
      }
    });
  },

  highlightColumn(header) {
    if (!header) return;

    const colIdx = Array.from(header.parentElement.children).indexOf(header);
    header.classList.add(CONFIG.CLASSES.HIGHLIGHT_COL);

    const rows = this.container.querySelectorAll(CONFIG.SELECTORS.TBODY_ROWS);
    rows.forEach(row => {
      const cell = row.cells[colIdx + 1];
      if (cell && this.isActiveCell(cell)) {
        cell.classList.add(CONFIG.CLASSES.HIGHLIGHT_CELL);
        row.cells[0].classList.add(CONFIG.CLASSES.HIGHLIGHT_API_NAME);
      }
    });
  },

  isActiveCell(cell) {
    return cell.classList.contains(CONFIG.CLASSES.LTS) ||
           cell.classList.contains(CONFIG.CLASSES.PREVIEW);
  },

  getHeaderByIndex(idx) {
    const headers = this.container.querySelectorAll(CONFIG.SELECTORS.HEADER_CELLS);
    return headers[idx] || null;
  },

  clearRowHighlight(row) {
    if (!row) return;

    row.classList.remove(CONFIG.CLASSES.HIGHLIGHT);

    const headers = this.container.querySelectorAll(CONFIG.SELECTORS.HEADER_CELLS);
    headers.forEach(h => h.classList.remove(CONFIG.CLASSES.HIGHLIGHT_COL));
  },

  clearColumnHighlight(header) {
    if (!header) return;

    header.classList.remove(CONFIG.CLASSES.HIGHLIGHT_COL);

    const rows = this.container.querySelectorAll(CONFIG.SELECTORS.TBODY_ROWS);
    rows.forEach(row => {
      Array.from(row.cells).forEach(cell => {
        cell.classList.remove(CONFIG.CLASSES.HIGHLIGHT_CELL);
        cell.classList.remove(CONFIG.CLASSES.HIGHLIGHT_API_NAME);
      });
    });
  },

  initStickyScroll() {
    if (!this.container) return;

    const table = this.container.querySelector('.api-version-graph-table');
    if (!table) return;

    this.container.addEventListener('scroll', () => {
      const scrollLeft = this.container.scrollLeft;
      const scrollTop = this.container.scrollTop;

      const firstCells = table.querySelectorAll('.api-name');
      firstCells.forEach(cell => {
        cell.style.transform = `translateX(${scrollLeft}px)`;
      });

      const headerRow1 = table.querySelectorAll('thead tr:first-child th');
      const headerRow2 = table.querySelectorAll('thead tr:nth-child(2) th');

      headerRow1.forEach(cell => {
        if (!cell.classList.contains('api-name') && cell !== table.querySelector('thead tr:first-child th:first-child')) {
          cell.style.transform = `translateY(${scrollTop}px)`;
        }
      });

      headerRow2.forEach(cell => {
        cell.style.transform = `translateY(${scrollTop}px)`;
      });

      const cornerCell = table.querySelector('thead tr:first-child th:first-child');
      if (cornerCell) {
        cornerCell.style.transform = `translate(${scrollLeft}px, ${scrollTop}px)`;
      }
    });
  }
};