/* ============================================================
   App Router & Utilities
   ============================================================ */

(function () {
  'use strict';

  const D = APP_DATA;
  const TODAY = new Date(D.today + 'T00:00:00');

  // Formatting utilities
  const fmt = (n) => n.toLocaleString('en-US');
  const fmtD = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const fmtP = (n) => '$' + n.toFixed(n < 0.01 ? 6 : n < 0.1 ? 5 : 4);
  const pct = (n, d) => d === 0 ? 0 : Math.round((n / d) * 100);

  function parseDate(str) { return new Date(str + 'T00:00:00'); }

  function shortDate(str) {
    return parseDate(str).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function getWeekKey(dateStr) {
    const d = parseDate(dateStr);
    const jan1 = new Date(d.getFullYear(), 0, 1);
    const days = Math.floor((d - jan1) / 86400000);
    return Math.ceil((days + jan1.getDay() + 1) / 7);
  }

  function getWeekLabel(dateStr) {
    const d = parseDate(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  // Data helpers
  function getCustomer(id) { return D.customers.find(c => c.id === id); }
  function getPart(id) { return D.parts.find(p => p.id === id); }
  function getPartsByCustomer(custId) { return D.parts.filter(p => p.customerId === custId); }
  function getOrdersByPart(partId) { return D.openOrders.filter(o => o.partId === partId); }
  function getShipmentsByPart(partId) { return D.shipments.filter(s => s.partId === partId); }
  function getMoldsByPart(partId) { return D.molds.filter(m => m.partId === partId); }
  function getBomByPart(partId) { return D.bom.filter(b => b.partId === partId); }
  function getMaterial(id) { return D.materials.find(m => m.id === id); }

  function getCustomerMetrics(custId) {
    const parts = getPartsByCustomer(custId);
    let totalOpenValue = 0, totalPastDueValue = 0, totalOpenQty = 0;
    const today = TODAY.getTime();

    parts.forEach(p => {
      const orders = getOrdersByPart(p.id);
      orders.forEach(o => {
        totalOpenValue += o.openQty * o.pricePerPc;
        totalOpenQty += o.openQty;
        const due = parseDate(o.dueDate).getTime();
        if (due < today && o.openQty > 0) {
          totalPastDueValue += o.openQty * o.pricePerPc;
        }
      });
    });

    const shipments = D.shipments.filter(s => parts.some(p => p.id === s.partId));
    const lastShipDate = shipments.length > 0 ? shipments.sort((a, b) => b.date.localeCompare(a.date))[0].date : null;

    return { totalOpenValue, totalPastDueValue, totalOpenQty, partsCount: parts.length, lastShipDate };
  }

  function getPartWeeklyCapacity(partId) {
    const molds = getMoldsByPart(partId);
    let totalCav = 0, cyclesPerHr = 0;
    molds.forEach(m => { totalCav += m.openCav; cyclesPerHr = m.cyclesPerHr; });
    return totalCav * cyclesPerHr * 24 * 7;
  }

  // Gauge SVG builder
  function buildGaugeSVG(pctVal, label) {
    const r = 32;
    const circ = 2 * Math.PI * r;
    const offset = circ - (Math.min(pctVal, 100) / 100) * circ;
    let color = 'var(--green-500)';
    if (pctVal <= 0) color = 'var(--red-500)';
    else if (pctVal <= 20) color = 'var(--red-500)';
    else if (pctVal <= 40) color = 'var(--yellow-500)';

    return `
      <div class="gauge-container">
        <span class="gauge-label">${label}</span>
        <svg class="gauge-svg" viewBox="0 0 80 80">
          <circle class="gauge-bg" cx="40" cy="40" r="${r}"/>
          <circle class="gauge-fill" cx="40" cy="40" r="${r}"
            stroke="${color}" stroke-dasharray="${circ}" stroke-dashoffset="${offset}"/>
        </svg>
        <span class="gauge-text" style="color:${color}">${pctVal.toFixed(0)}%</span>
      </div>`;
  }

  // Router
  function getRoute() {
    const hash = window.location.hash || '#/';
    const parts = hash.slice(2).split('/');
    return { page: parts[0] || 'dashboard', id: parts[1] || null };
  }

  function navigate(hash) {
    window.location.hash = hash;
  }

  function updateNav() {
    const route = getRoute();
    document.querySelectorAll('.nav-item').forEach(el => {
      el.classList.remove('active');
      const page = el.dataset.page;
      if (page === 'dashboard' && (route.page === '' || route.page === 'dashboard' || route.page === 'customer' || route.page === 'part')) {
        el.classList.add('active');
      } else if (page === route.page) {
        el.classList.add('active');
      }
    });
  }

  function updateBreadcrumb() {
    const route = getRoute();
    const bc = document.getElementById('breadcrumb');
    let html = '<a href="#/">Dashboard</a>';

    if (route.page === 'customer' && route.id) {
      const cust = getCustomer(route.id);
      if (cust) {
        html += '<span class="sep">›</span><span class="current">' + cust.shortName + '</span>';
      }
    } else if (route.page === 'part' && route.id) {
      const part = getPart(route.id);
      if (part) {
        const cust = getCustomer(part.customerId);
        html += '<span class="sep">›</span><a href="#/customer/' + cust.id + '">' + cust.shortName + '</a>';
        html += '<span class="sep">›</span><span class="current">' + part.partNumber + ' — ' + part.description + '</span>';
      }
    } else if (route.page === 'materials') {
      html += '<span class="sep">›</span><span class="current">Material Requirements</span>';
    } else if (route.page === 'reports') {
      html += '<span class="sep">›</span><span class="current">Reports</span>';
    } else if (route.page === 'future') {
      html += '<span class="sep">›</span><span class="current">Planned Features</span>';
    }

    bc.innerHTML = html;
  }

  function renderPage() {
    const route = getRoute();
    const content = document.getElementById('contentArea');
    content.innerHTML = '';
    updateNav();
    updateBreadcrumb();

    switch (route.page) {
      case '':
      case 'dashboard':
        window.renderDashboard(content);
        break;
      case 'customer':
        window.renderCustomerPage(content, route.id);
        break;
      case 'part':
        window.renderPartDetail(content, route.id);
        break;
      case 'materials':
        window.renderMaterials(content);
        break;
      case 'reports':
        window.renderReports(content);
        break;
      case 'future':
        window.renderFuture(content);
        break;
      default:
        window.renderDashboard(content);
    }
  }

  // Search
  function initSearch() {
    const input = document.getElementById('globalSearch');
    const searchBox = input.parentElement;
    let resultsDiv = searchBox.querySelector('.search-results');
    if (!resultsDiv) {
      resultsDiv = document.createElement('div');
      resultsDiv.className = 'search-results';
      searchBox.style.position = 'relative';
      searchBox.appendChild(resultsDiv);
    }

    input.addEventListener('input', function () {
      const q = this.value.toLowerCase().trim();
      if (q.length < 2) { resultsDiv.classList.remove('visible'); return; }

      const results = [];
      D.customers.forEach(c => {
        if (c.name.toLowerCase().includes(q) || c.shortName.toLowerCase().includes(q)) {
          results.push({ type: 'Customer', name: c.name, detail: c.shortName, href: '#/customer/' + c.id });
        }
      });
      D.parts.forEach(p => {
        if (p.partNumber.includes(q) || p.description.toLowerCase().includes(q) || p.customerPartNo.toLowerCase().includes(q)) {
          const cust = getCustomer(p.customerId);
          results.push({ type: 'Part', name: p.partNumber + ' — ' + p.description, detail: cust.shortName, href: '#/part/' + p.id });
        }
      });
      D.openOrders.forEach(o => {
        if (o.po.toLowerCase().includes(q) || o.order.toLowerCase().includes(q)) {
          const part = getPart(o.partId);
          results.push({ type: 'Order', name: o.order + '-' + o.line + ' (PO: ' + o.po + ')', detail: part.partNumber, href: '#/part/' + o.partId });
        }
      });

      if (results.length === 0) {
        resultsDiv.innerHTML = '<div class="search-result-item"><span style="color:var(--gray-500)">No results found</span></div>';
      } else {
        resultsDiv.innerHTML = results.slice(0, 8).map(r =>
          `<div class="search-result-item" data-href="${r.href}">
            <span class="search-result-type">${r.type}</span>
            <span class="search-result-name">${r.name}</span>
            <span class="search-result-detail">${r.detail}</span>
          </div>`
        ).join('');
      }
      resultsDiv.classList.add('visible');
    });

    resultsDiv.addEventListener('click', function (e) {
      const item = e.target.closest('.search-result-item');
      if (item && item.dataset.href) {
        navigate(item.dataset.href);
        input.value = '';
        resultsDiv.classList.remove('visible');
      }
    });

    document.addEventListener('click', function (e) {
      if (!searchBox.contains(e.target)) {
        resultsDiv.classList.remove('visible');
      }
    });
  }

  // Expose utilities globally for page modules
  window.APP = {
    D, TODAY, fmt, fmtD, fmtP, pct, parseDate, shortDate, getWeekKey, getWeekLabel,
    getCustomer, getPart, getPartsByCustomer, getOrdersByPart, getShipmentsByPart,
    getMoldsByPart, getBomByPart, getMaterial, getCustomerMetrics, getPartWeeklyCapacity,
    buildGaugeSVG, navigate
  };

  // Init
  window.addEventListener('hashchange', renderPage);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { renderPage(); initSearch(); });
  } else {
    renderPage();
    initSearch();
  }
})();
