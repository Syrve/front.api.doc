'use strict';

const TableBuilder = {
  createTable() {
    const table = document.createElement('table');
    table.className = CONFIG.CLASSES.TABLE;
    return table;
  },

  createHeader(productVersions, yearGroups) {
    const thead = document.createElement('thead');
    thead.appendChild(this.createYearRow(productVersions, yearGroups));
    thead.appendChild(this.createVersionRow(productVersions));
    return thead;
  },

  createYearRow(productVersions, yearGroups) {
    const tr = document.createElement('tr');

    const firstTh = document.createElement('th');
    firstTh.rowSpan = 2;
    firstTh.textContent = 'API Version';
    tr.appendChild(firstTh);

    let processedCount = 0;
    productVersions.forEach((pv, idx) => {
      if (processedCount > idx) return;

      const yearGroup = yearGroups.find(yg =>
        idx >= yg.startIdx && idx < yg.startIdx + yg.count
      );

      if (yearGroup && idx === yearGroup.startIdx) {
        const th = document.createElement('th');
        th.colSpan = yearGroup.count;
        th.className = CONFIG.CLASSES.YEAR_HEADER;
        th.textContent = yearGroup.year;
        tr.appendChild(th);
        processedCount = yearGroup.startIdx + yearGroup.count;
      } else if (!yearGroup && (idx === 0 || productVersions[idx - 1].year !== null)) {
        let countNoYear = 0;
        for (let i = idx; i < productVersions.length && productVersions[i].year === null; i++) {
          countNoYear++;
        }
        if (countNoYear > 0) {
          const th = document.createElement('th');
          th.colSpan = countNoYear;
          th.className = CONFIG.CLASSES.YEAR_HEADER;
          th.textContent = '—';
          tr.appendChild(th);
          processedCount = idx + countNoYear;
        }
      }
    });

    return tr;
  },

  createVersionRow(productVersions) {
    const tr = document.createElement('tr');

    productVersions.forEach((pv, idx) => {
      const th = document.createElement('th');
      th.textContent = pv.version;

      if (this.isFirstInYear(idx, productVersions)) {
        th.classList.add(CONFIG.CLASSES.YEAR_SEPARATOR);
      }

      tr.appendChild(th);
    });

    return tr;
  },

  createBody(filteredApis, productVersions) {
    const tbody = document.createElement('tbody');

    filteredApis.forEach(api => {
      tbody.appendChild(this.createApiRow(api, productVersions));
    });

    return tbody;
  },

  createApiRow(api, productVersions) {
    const tr = document.createElement('tr');
    tr.dataset.api = api.name;
    tr.dataset.type = api.type;
    tr.dataset.actual = api.actual;

    tr.appendChild(this.createApiNameCell(api.name));

    productVersions.forEach((pv, idx) => {
      tr.appendChild(this.createVersionCell(api, pv, idx, productVersions));
    });

    return tr;
  },

  createApiNameCell(name) {
    const td = document.createElement('td');
    td.className = CONFIG.CLASSES.API_NAME;
    td.textContent = name;
    return td;
  },

  createVersionCell(api, productVersion, idx, allVersions) {
    const td = document.createElement('td');

    const isActive = VersionDataStore.isVersionInRange(
      productVersion.version,
      api.from,
      api.to
    );
    const isDev = VersionDataStore.isDevPeriod(api, productVersion.version);

    if (isActive) {
      td.classList.add(api.type);
    } else if (isDev) {
      td.classList.add(CONFIG.CLASSES.LTS_DEV);
    }

    if (this.isFirstInYear(idx, allVersions)) {
      td.classList.add(CONFIG.CLASSES.YEAR_SEPARATOR);
    }

    return td;
  },

  isFirstInYear(idx, versions) {
    return idx > 0 &&
           versions[idx - 1].year !== null &&
           versions[idx].year !== null &&
           versions[idx - 1].year !== versions[idx].year;
  }
};