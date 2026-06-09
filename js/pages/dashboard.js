/* ============================================================
   Dashboard Page
   ============================================================ */

window.renderDashboard = function (container) {
  const { D, TODAY, fmt, fmtD, shortDate, parseDate, getCustomerMetrics, getPartsByCustomer, getMoldsByPart } = window.APP;

  // Build alerts
  const alerts = [];
  const today = TODAY.getTime();
  const oneWeek = 7 * 86400000;

  D.openOrders.forEach(o => {
    const due = parseDate(o.dueDate).getTime();
    if (due < today && o.openQty > 0) {
      const part = D.parts.find(p => p.id === o.partId);
      alerts.push({ type: 'alert-red', icon: 'error', text: `OVERDUE: ${o.order}-${o.line} (${part.partNumber}) — ${fmt(o.openQty)} PC due ${shortDate(o.dueDate)}` });
    }
  });

  D.molds.forEach(m => {
    if (m.pmRemain <= 15) {
      const cls = m.pmRemain <= 5 ? 'alert-red' : 'alert-yellow';
      alerts.push({ type: cls, icon: 'build', text: `Mold ${m.id} PM at ${m.pmRemain.toFixed(0)}%` });
    }
  });

  D.customers.forEach(c => {
    const needsResp = c.notes.filter(n => n.status === 'needs-response');
    if (needsResp.length > 0) {
      alerts.push({ type: 'alert-yellow', icon: 'chat_bubble', text: `${c.shortName}: ${needsResp.length} note(s) need response` });
    }
  });

  D.parts.forEach(p => {
    const needsResp = p.notes.filter(n => n.status === 'needs-response');
    if (needsResp.length > 0) {
      alerts.push({ type: 'alert-yellow', icon: 'chat_bubble', text: `${p.partNumber}: Note needs response` });
    }
  });

  // Build page
  let html = '';

  html += '<h1 class="page-title">Customer Dashboard</h1>';

  // KPI summary
  let totalPipeline = 0, totalPastDue = 0, totalParts = 0;
  D.customers.forEach(c => {
    const m = getCustomerMetrics(c.id);
    totalPipeline += m.totalOpenValue;
    totalPastDue += m.totalPastDueValue;
    totalParts += m.partsCount;
  });

  const criticalCount = alerts.filter(a => a.type === 'alert-red').length;
  const warningCount = alerts.filter(a => a.type === 'alert-yellow').length;

  html += '<div class="kpi-grid">';
  html += `<div class="kpi-card kpi-card-clickable" id="customersKpiCard" style="cursor:pointer">
    <div class="kpi-top"><span class="kpi-label">Active Customers</span><div class="kpi-icon"><span class="material-icons-round">business</span></div></div>
    <div class="kpi-value">${D.customers.length}</div>
    <div class="kpi-sub">${totalParts} active parts · Click to view</div>
  </div>`;
  html += `<div class="kpi-card kpi-card-clickable" id="pipelineKpiCard" style="cursor:pointer">
    <div class="kpi-top"><span class="kpi-label">Open Order Pipeline</span><div class="kpi-icon"><span class="material-icons-round">request_quote</span></div></div>
    <div class="kpi-value">${fmtD(totalPipeline)}</div>
    <div class="kpi-sub">${D.openOrders.length} order lines · Click to view</div>
  </div>`;
  html += `<div class="kpi-card kpi-card-clickable" id="pastDueKpiCard" style="cursor:pointer">
    <div class="kpi-top"><span class="kpi-label">Past Due</span><div class="kpi-icon"><span class="material-icons-round">warning</span></div></div>
    <div class="kpi-value">${fmtD(totalPastDue)}</div>
    <div class="kpi-sub">${totalPastDue > 0 ? '<span class="negative">Requires attention</span> · Click to view' : '<span class="positive">None</span>'}</div>
  </div>`;
  html += `<div class="kpi-card kpi-card-clickable" id="alertsKpiCard" style="cursor:pointer">
    <div class="kpi-top"><span class="kpi-label">Alerts</span><div class="kpi-icon"><span class="material-icons-round">notifications_active</span></div></div>
    <div class="kpi-value">${alerts.length}</div>
    <div class="kpi-sub">${criticalCount > 0 ? `<span class="negative">${criticalCount} critical</span>` : ''} ${warningCount > 0 ? `<span style="color:var(--yellow-500);font-weight:600">${warningCount} warning</span>` : ''} ${alerts.length === 0 ? '<span class="positive">All clear</span>' : '· Click to view'}</div>
  </div>`;
  html += '</div>';

  // Customer header row
  html += `<div class="section-header"><span class="material-icons-round">people</span><h2>All Customers</h2><span class="badge">${D.customers.length} customers</span></div>`;

  // Column headers
  html += `<div class="customer-row" style="background:transparent;box-shadow:none;padding:8px 20px;cursor:default;font-size:0.7rem;font-weight:600;color:var(--gray-500);text-transform:uppercase;letter-spacing:0.04em;">
    <div>Customer</div>
    <div style="text-align:center">Parts</div>
    <div style="text-align:center">Open Orders</div>
    <div style="text-align:center">Past Due</div>
    <div style="text-align:center">OTD %</div>
    <div style="text-align:center">Last Shipment</div>
  </div>`;

  html += '<div class="customer-grid">';
  D.customers.forEach(c => {
    const m = getCustomerMetrics(c.id);
    const pastDueClass = m.totalPastDueValue > 0 ? 'negative' : '';
    html += `<a href="#/customer/${c.id}" class="customer-row">
      <div>
        <div class="customer-name">${c.name}</div>
        <div class="customer-name-sub">${c.contact} · ${c.email}</div>
      </div>
      <div class="customer-metric">
        <div class="customer-metric-value">${m.partsCount}</div>
        <div class="customer-metric-label">Parts</div>
      </div>
      <div class="customer-metric">
        <div class="customer-metric-value">${fmtD(m.totalOpenValue)}</div>
        <div class="customer-metric-label">Open Value</div>
      </div>
      <div class="customer-metric">
        <div class="customer-metric-value ${pastDueClass}">${fmtD(m.totalPastDueValue)}</div>
        <div class="customer-metric-label">Past Due</div>
      </div>
      <div class="customer-metric">
        <div class="customer-metric-value">${c.otdPct}%</div>
        <div class="customer-metric-label">OTD</div>
      </div>
      <div class="customer-metric">
        <div class="customer-metric-value" style="font-size:0.85rem">${m.lastShipDate ? shortDate(m.lastShipDate) : '—'}</div>
        <div class="customer-metric-label">Last Ship</div>
      </div>
    </a>`;
  });
  html += '</div>';

  // === MODALS ===

  // Customers modal
  html += `<div class="modal-overlay" id="customersModal" style="display:none">
    <div class="modal-content modal-wide">
      <div class="modal-header">
        <h2><span class="material-icons-round" style="vertical-align:middle;margin-right:8px;color:var(--blue-500)">business</span>Active Customers (${D.customers.length})</h2>
        <button class="modal-close" data-modal="customersModal"><span class="material-icons-round">close</span></button>
      </div>
      <div class="modal-body">
        <table class="data-table"><thead><tr><th>Customer</th><th>Contact</th><th class="num">Parts</th><th class="num">OTD %</th><th class="num">YTD Revenue</th></tr></thead><tbody>`;
  D.customers.forEach(c => {
    html += `<tr onclick="window.APP.navigate('#/customer/${c.id}')" style="cursor:pointer"><td><strong>${c.name}</strong></td><td>${c.contact}</td><td class="num">${getPartsByCustomer(c.id).length}</td><td class="num">${c.otdPct}%</td><td class="num">${fmtD(c.ytdRevenue)}</td></tr>`;
  });
  html += `</tbody></table></div></div></div>`;

  // Pipeline modal
  html += `<div class="modal-overlay" id="pipelineModal" style="display:none">
    <div class="modal-content modal-wide">
      <div class="modal-header">
        <h2><span class="material-icons-round" style="vertical-align:middle;margin-right:8px;color:var(--blue-500)">request_quote</span>Open Order Pipeline (${D.openOrders.length} lines)</h2>
        <button class="modal-close" data-modal="pipelineModal"><span class="material-icons-round">close</span></button>
      </div>
      <div class="modal-body">
        <table class="data-table"><thead><tr><th>Order</th><th>Part</th><th>Customer</th><th>Due Date</th><th class="num">Open Qty</th><th class="num">Value</th><th>Status</th></tr></thead><tbody>`;
  D.openOrders.forEach(o => {
    const part = D.parts.find(p => p.id === o.partId);
    const cust = D.customers.find(c => c.id === part.customerId);
    const due = parseDate(o.dueDate).getTime();
    let statusClass = 'on-track', statusText = 'On Track';
    if (due < today) { statusClass = 'overdue'; statusText = 'Overdue'; }
    else if (due <= today + oneWeek) { statusClass = 'due-soon'; statusText = 'Due Soon'; }
    html += `<tr onclick="window.APP.navigate('#/part/${part.id}')" style="cursor:pointer"><td>${o.order}-${o.line}</td><td>${part.partNumber}</td><td>${cust.shortName}</td><td>${shortDate(o.dueDate)}</td><td class="num">${fmt(o.openQty)}</td><td class="num">${fmtD(o.openQty * o.pricePerPc)}</td><td><span class="status-pill ${statusClass}">${statusText}</span></td></tr>`;
  });
  html += `</tbody></table></div></div></div>`;

  // Past Due modal
  const pastDueOrders = D.openOrders.filter(o => parseDate(o.dueDate).getTime() < today && o.openQty > 0);
  html += `<div class="modal-overlay" id="pastDueModal" style="display:none">
    <div class="modal-content modal-wide">
      <div class="modal-header">
        <h2><span class="material-icons-round" style="vertical-align:middle;margin-right:8px;color:var(--red-500)">warning</span>Past Due Orders (${pastDueOrders.length} lines)</h2>
        <button class="modal-close" data-modal="pastDueModal"><span class="material-icons-round">close</span></button>
      </div>
      <div class="modal-body">`;
  if (pastDueOrders.length === 0) {
    html += '<p style="text-align:center;color:var(--gray-500);padding:20px">No past due orders. All current.</p>';
  } else {
    html += `<table class="data-table"><thead><tr><th>Order</th><th>Part</th><th>Customer</th><th>Due Date</th><th class="num">Open Qty</th><th class="num">Value</th><th class="num">Days Late</th></tr></thead><tbody>`;
    pastDueOrders.forEach(o => {
      const part = D.parts.find(p => p.id === o.partId);
      const cust = D.customers.find(c => c.id === part.customerId);
      const daysLate = Math.floor((today - parseDate(o.dueDate).getTime()) / 86400000);
      html += `<tr onclick="window.APP.navigate('#/part/${part.id}')" style="cursor:pointer"><td>${o.order}-${o.line}</td><td>${part.partNumber}</td><td>${cust.shortName}</td><td>${shortDate(o.dueDate)}</td><td class="num">${fmt(o.openQty)}</td><td class="num">${fmtD(o.openQty * o.pricePerPc)}</td><td class="num" style="color:var(--red-500);font-weight:600">${daysLate} days</td></tr>`;
    });
    html += `</tbody></table>`;
  }
  html += `</div></div></div>`;

  // Alerts modal
  html += `<div class="modal-overlay" id="alertsModal" style="display:none">
    <div class="modal-content">
      <div class="modal-header">
        <h2><span class="material-icons-round" style="vertical-align:middle;margin-right:8px;color:var(--blue-500)">notifications_active</span>Alerts (${alerts.length})</h2>
        <button class="modal-close" data-modal="alertsModal"><span class="material-icons-round">close</span></button>
      </div>
      <div class="modal-body">`;

  if (alerts.length === 0) {
    html += '<p style="text-align:center;color:var(--gray-500);padding:20px">No active alerts. All systems normal.</p>';
  } else {
    html += alerts.map(a => `<div class="alert-card ${a.type}"><span class="material-icons-round">${a.icon}</span>${a.text}</div>`).join('');
  }

  html += `</div></div></div>`;

  container.innerHTML = html;

  // Modal click handlers
  const modalMap = {
    customersKpiCard: 'customersModal',
    pipelineKpiCard: 'pipelineModal',
    pastDueKpiCard: 'pastDueModal',
    alertsKpiCard: 'alertsModal'
  };

  Object.entries(modalMap).forEach(([cardId, modalId]) => {
    const card = document.getElementById(cardId);
    const modal = document.getElementById(modalId);
    if (card && modal) {
      card.addEventListener('click', () => { modal.style.display = 'flex'; });
      modal.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });
    }
  });

  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => {
      const modalId = btn.dataset.modal;
      const modal = document.getElementById(modalId);
      if (modal) modal.style.display = 'none';
    });
  });
};
