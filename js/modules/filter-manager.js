'use strict';

const FilterManager = {
  state: {
    lts: true,
    preview: true
  },

  listeners: [],

  setState(key, value) {
    this.state[key] = value;
    this.notify();
  },

  getState() {
    return { ...this.state };
  },

  applyFilters(apiVersions) {
    return apiVersions.filter(api => {
      if (!this.state.lts && api.type === 'lts') {
        return false;
      }
      if (!this.state.preview && api.type === 'preview') {
        return false;
      }

      return true;
    });
  },

  notify() {
    this.listeners.forEach(fn => fn(this.state));
  },

  subscribe(fn) {
    this.listeners.push(fn);
  }
};