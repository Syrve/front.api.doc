'use strict';

const VersionGraphApp = {
  init() {
    TableRenderer.init(CONFIG.SELECTORS.CONTAINER);

    FilterManager.subscribe(() => {
      TableRenderer.render();
    });

    this.bindFilters();

    TableRenderer.render();
  },

  bindFilters() {
    const filters = [
      { selector: CONFIG.SELECTORS.FILTER_LTS, key: 'lts' },
      { selector: CONFIG.SELECTORS.FILTER_PREVIEW, key: 'preview' }
    ];

    filters.forEach(({ selector, key }) => {
      const el = document.querySelector(selector);
      if (el) {
        el.addEventListener('change', () => {
          FilterManager.setState(key, el.checked);
        });
      }
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  VersionGraphApp.init();
});