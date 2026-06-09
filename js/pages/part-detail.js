/* ============================================================
   Part Detail Page
   ============================================================ */

window.renderPartDetail = function (container, partId) {
  const { D, TODAY, fmt, fmtD, fmtP, pct, parseDate, shortDate, getWeekKey, getWeekLabel, getPart, getCustomer, getOrdersByPart, getShipmentsByPart, getMoldsByPart, getBomByPart, getMaterial, getPartWeeklyCapacity, buildGaugeSVG } = window.APP;

  const part = getPart(partId);
  if (!part) { container.innerHTML = '<p>Part not found.</p>'; return; }

  const cust = getCustomer(part.customerId);
  const orders = getOrdersByPart(partId);
  const shipments = getShipmentsByPart(partId);
  const molds = getMoldsByPart(partId);
  const bomItems = getBomByPart(partId);
  const today = TODAY.getTime();
  const oneWeek = 7 * 86400000;
  const weeklyCapacity = getPartWeeklyCapacity(partId);

  const totalOpenQty = orders.reduce((s, o) => s + o.openQty, 0);
  const totalOpenValue = orders.reduce((s, o) => s + o.openQty * o.pricePerPc, 0);
  const margin = ((part.currentPrice - part.costPerPc) / part.currentPrice * 100).toFixed(1);

  const avgWeeklyShip = shipments.length > 0 ? shipments.reduce((s, sh) => s + sh.qty, 0) / Math.max(shipments.length / 2, 1) : 0;
  const daysOfSupply = avgWeeklyShip > 0 ? ((part.fgInventory / (avgWeeklyShip / 7))).toFixed(1) : '∞';

  let html = '';

  // Part header
  html += `<div class="part-header">
    <div class="part-header-info">
      <div class="part-header-title">${part.partNumber} — ${part.description}</div>
      <div class="part-header-meta">
        <span><span class="meta-label">Customer</span><span class="meta-value">${cust.shortName}</span></span>
        <span><span class="meta-label">Cust P/N</span><span class="meta-value">${part.customerPartNo}</span></span>
        <span><span class="meta-label">Prod Line</span><span class="meta-value">${part.productLine}</span></span>
        <span><span class="meta-label">Status</span><span class="meta-value" style="color:var(--green-500)">${part.status}</span></span>
      </div>
    </div>
  </div>`;

  // KPIs
  html += '<div class="kpi-grid">';
  html += `<div class="kpi-card">
    <div class="kpi-top"><span class="kpi-label">Price / Margin</span><div class="kpi-icon"><span class="material-icons-round">payments</span></div></div>
    <div class="kpi-value">${fmtP(part.currentPrice)}/PC</div>
    <div class="kpi-sub"><span class="positive">${margin}% margin</span> · Cost: ${fmtP(part.costPerPc)}/PC</div>
  </div>`;
  html += `<div class="kpi-card">
    <div class="kpi-top"><span class="kpi-label">Open Pipeline</span><div class="kpi-icon"><span class="material-icons-round">request_quote</span></div></div>
    <div class="kpi-value">${fmtD(totalOpenValue)}</div>
    <div class="kpi-sub">${fmt(totalOpenQty)} PC across ${orders.length} lines</div>
  </div>`;
  html += `<div class="kpi-card">
    <div class="kpi-top"><span class="kpi-label">FG Inventory</span><div class="kpi-icon"><span class="material-icons-round">inventory</span></div></div>
    <div class="kpi-value">${fmt(part.fgInventory)} PC</div>
    <div class="kpi-sub">${daysOfSupply} days of supply</div>
  </div>`;
  html += `<div class="kpi-card">
    <div class="kpi-top"><span class="kpi-label">Weekly Capacity</span><div class="kpi-icon"><span class="material-icons-round">precision_manufacturing</span></div></div>
    <div class="kpi-value">${fmt(weeklyCapacity)} PC</div>
    <div class="kpi-sub">${molds.length} mold(s) · ${molds.reduce((s, m) => s + m.openCav, 0)} total cav</div>
  </div>`;
  html += '</div>';

  // Charts
  html += '<div class="charts-grid">';

  // Weekly shipments chart
  html += `<div class="card chart-card">
    <div class="card-header"><span class="material-icons-round card-icon">bar_chart</span><h2>Recent Shipments</h2></div>
    <div class="chart-wrap"><canvas id="shipChart"></canvas></div>
  </div>`;

  // Demand vs capacity chart
  html += `<div class="card chart-card">
    <div class="card-header"><span class="material-icons-round card-icon">speed</span><h2>Demand vs. Capacity</h2></div>
    <div class="chart-wrap"><canvas id="capChart"></canvas></div>
  </div>`;
  html += '</div>';

  // Open Orders table
  html += `<div class="card" style="margin-bottom:20px">
    <div class="card-header"><span class="material-icons-round card-icon">list_alt</span><h2>Open Orders</h2><span class="badge">${orders.length} lines</span></div>
    <div class="card-body"><div class="table-wrap"><table class="data-table"><thead><tr>
      <th>Order</th><th>Line</th><th>PO</th><th>Due Date</th><th class="num">Order Qty</th><th class="num">Shipped</th><th class="num">Open Qty</th><th class="num">$/PC</th><th class="num">Value</th><th>Progress</th><th>Status</th>
    </tr></thead><tbody>`;

  let totOrdQty = 0, totShipped = 0, totOpen = 0, totValue = 0;
  orders.forEach(o => {
    const due = parseDate(o.dueDate).getTime();
    let rowClass = 'row-future', statusClass = 'on-track', statusText = 'On Track';
    if (due < today) { rowClass = 'row-overdue'; statusClass = 'overdue'; statusText = 'Overdue'; }
    else if (due <= today + oneWeek) { rowClass = 'row-due-soon'; statusClass = 'due-soon'; statusText = 'Due Soon'; }

    const pctDone = pct(o.shippedQty, o.orderQty);
    const barColor = statusClass === 'overdue' ? 'var(--red-500)' : statusClass === 'due-soon' ? 'var(--yellow-500)' : 'var(--green-500)';
    const value = o.openQty * o.pricePerPc;
    totOrdQty += o.orderQty; totShipped += o.shippedQty; totOpen += o.openQty; totValue += value;

    html += `<tr class="${rowClass}" style="cursor:default">
      <td>${o.order}</td><td>${o.line}</td><td>${o.po}</td><td>${shortDate(o.dueDate)}</td>
      <td class="num">${fmt(o.orderQty)}</td><td class="num">${fmt(o.shippedQty)}</td><td class="num">${fmt(o.openQty)}</td>
      <td class="num">${fmtP(o.pricePerPc)}</td><td class="num">${fmtD(value)}</td>
      <td><div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${pctDone}%;background:${barColor}"></div></div></td>
      <td><span class="status-pill ${statusClass}">${statusText}</span></td>
    </tr>`;
  });

  html += `</tbody><tfoot><tr>
    <td colspan="4"><strong>Totals</strong></td>
    <td class="num">${fmt(totOrdQty)}</td><td class="num">${fmt(totShipped)}</td><td class="num">${fmt(totOpen)}</td>
    <td></td><td class="num">${fmtD(totValue)}</td><td></td><td></td>
  </tr></tfoot></table></div></div></div>`;

  // Mold Health
  if (molds.length > 0) {
    html += `<div class="section-header"><span class="material-icons-round">precision_manufacturing</span><h2>Mold Health & Status</h2></div>`;
    html += '<div class="mold-grid">';
    molds.forEach(m => {
      const blockedHtml = m.blockedPct > 0 ? `<span class="mold-blocked">${m.blockedPct}% blocked</span>` : '';
      html += `<div class="mold-card">
        <div class="mold-card-header">
          <div><div class="mold-id">${m.id}</div><div class="mold-cavs">Cavities: <strong>${m.openCav}</strong> / ${m.fullCav} ${blockedHtml}</div></div>
          <div style="text-align:right;font-size:0.72rem;color:var(--gray-500)">${fmt(m.openCav * m.cyclesPerHr)} PC/hr</div>
        </div>
        <div class="mold-gauges">${buildGaugeSVG(m.cleanRemain, 'Clean')}${buildGaugeSVG(m.pmRemain, 'PM')}</div>
      </div>`;
    });
    html += '</div>';
  }

  // BOM
  html += `<div class="card" style="margin-top:20px;margin-bottom:20px">
    <div class="card-header"><span class="material-icons-round card-icon">account_tree</span><h2>Bill of Materials</h2></div>
    <div class="bom-tree">`;
  bomItems.forEach(b => {
    const lvlClass = b.level > 0 ? `bom-level-${b.level}` : '';
    const typeClass = b.type.toLowerCase();
    const qtyDisplay = b.qtyPer < 0.01 ? b.qtyPer.toFixed(6) : b.qtyPer.toFixed(1);
    html += `<div class="bom-node ${lvlClass}">
      <div class="bom-item">
        <span class="bom-type-badge ${typeClass}">${b.type}</span>
        <div class="bom-details"><span class="bom-part-no">${b.child}</span><span class="bom-desc">${b.desc}</span></div>
        <div class="bom-qty"><div class="bom-qty-value">${qtyDisplay}</div><div class="bom-qty-uom">${b.uom} / PC</div></div>
      </div>
    </div>`;
  });
  html += '</div></div>';

  // Inventory
  html += `<div class="card" style="margin-bottom:20px">
    <div class="card-header"><span class="material-icons-round card-icon">inventory_2</span><h2>Inventory</h2></div>
    <div class="card-body">
      <div class="inv-stat-row"><span class="inv-stat-label">Finished Goods</span><span class="inv-stat-value">${fmt(part.fgInventory)} PC</span></div>
      <div class="inv-stat-row"><span class="inv-stat-label">Location</span><span class="inv-stat-value">${part.fgLocation}</span></div>
      <div class="inv-stat-row"><span class="inv-stat-label">Days of Supply</span><span class="inv-stat-value ${parseFloat(daysOfSupply) < 3 ? 'danger' : parseFloat(daysOfSupply) < 7 ? 'warning' : 'good'}">${daysOfSupply} days</span></div>
      ${part.wipQty > 0 ? `<div class="inv-stat-row"><span class="inv-stat-label">WIP</span><span class="inv-stat-value">${fmt(part.wipQty)} EA</span></div>` : ''}
      <div class="inv-stat-row"><span class="inv-stat-label">Material Required (Open Orders)</span><span class="inv-stat-value" style="color:var(--blue-700)">${fmt(Math.ceil(totalOpenQty * part.materialUsage))} LBS</span></div>
    </div>
  </div>`;

  // Recent Shipments
  html += `<div class="card" style="margin-bottom:20px">
    <div class="card-header"><span class="material-icons-round card-icon">local_shipping</span><h2>Recent Shipments</h2></div>
    <div class="card-body"><div class="table-wrap"><table class="data-table"><thead><tr>
      <th>Date</th><th>Ship ID</th><th class="num">Qty</th><th class="num">Revenue</th><th class="num">Cost</th><th class="num">Margin</th>
    </tr></thead><tbody>`;
  shipments.slice(0, 10).forEach(s => {
    const marginPct = ((s.revenue - s.cost) / s.revenue * 100).toFixed(1);
    html += `<tr style="cursor:default"><td>${shortDate(s.date)}</td><td>${s.shipId}</td><td class="num">${fmt(s.qty)}</td><td class="num">${fmtD(s.revenue)}</td><td class="num">${fmtD(s.cost)}</td><td class="num">${marginPct}%</td></tr>`;
  });
  html += '</tbody></table></div></div></div>';

  // Custom Fields
  html += `<div class="card" style="margin-bottom:20px">
    <div class="card-header"><span class="material-icons-round card-icon">tune</span><h2>Custom Data Fields</h2>
      <button class="btn btn-secondary btn-sm" style="margin-left:auto" onclick="alert('Add custom field (demo)')"><span class="material-icons-round">add</span> Add Field</button>
    </div>
    <div class="card-body">`;
  if (part.customFields.length > 0) {
    html += '<div class="custom-fields-grid">';
    part.customFields.forEach(f => {
      html += `<div class="custom-field-item"><div class="custom-field-key">${f.key}</div><div class="custom-field-value">${f.value}</div></div>`;
    });
    html += '</div>';
  } else {
    html += '<p style="font-size:0.82rem;color:var(--gray-500)">No custom fields added yet.</p>';
  }
  html += '</div></div>';

  // Notes
  html += `<div class="card" style="margin-bottom:20px">
    <div class="card-header"><span class="material-icons-round card-icon">sticky_note_2</span><h2>Notes</h2><span class="badge">${part.notes.length}</span></div>
    <div class="card-body">`;
  if (part.notes.length === 0) {
    html += '<p style="font-size:0.82rem;color:var(--gray-500)">No notes yet.</p>';
  } else {
    part.notes.forEach(n => {
      html += `<div class="note-card ${n.status}">
        <div class="note-header"><span class="note-user">${n.user}</span><span>${shortDate(n.date)}</span>
          ${n.status === 'needs-response' ? '<span class="note-status"><span class="status-pill needs-response">Needs Response</span></span>' : ''}
        </div>
        <div class="note-text">${n.text}</div>`;
      n.replies.forEach(r => {
        html += `<div class="note-reply"><div class="note-header"><span class="note-user">${r.user}</span><span>${shortDate(r.date)}</span></div><div class="note-text">${r.text}</div></div>`;
      });
      html += '</div>';
    });
  }
  html += `<div class="add-note-form">
    <textarea id="partNoteInput" placeholder="Add a note about this part..."></textarea>
    <button class="btn btn-primary btn-sm" id="addPartNoteBtn"><span class="material-icons-round">send</span></button>
  </div></div></div>`;

  // Files
  html += `<div class="card">
    <div class="card-header"><span class="material-icons-round card-icon">attach_file</span><h2>Files</h2><span class="badge">${part.files.length}</span></div>
    <div class="card-body">`;
  part.files.forEach(f => {
    html += `<div class="file-item"><span class="material-icons-round">description</span><span class="file-name">${f.name}</span><span class="file-meta">${f.uploadedBy} · ${shortDate(f.date)} · ${f.size}</span></div>`;
  });
  html += `<div class="file-upload-area" id="partFileUploadArea">
    <span class="material-icons-round" style="font-size:24px;display:block;margin-bottom:4px">cloud_upload</span>
    Click or drag files here to upload
    <input type="file" id="partFileInput" style="display:none">
  </div></div></div>`;

  container.innerHTML = html;

  // Add note handler
  document.getElementById('addPartNoteBtn').addEventListener('click', function () {
    const textarea = document.getElementById('partNoteInput');
    const text = textarea.value.trim();
    if (!text) return;
    part.notes.unshift({
      id: 'PN' + Date.now(),
      date: D.today,
      user: 'You',
      text: text,
      status: '',
      replies: []
    });
    window.renderPartDetail(container, partId);
  });

  // File upload handler
  document.getElementById('partFileUploadArea').addEventListener('click', () => document.getElementById('partFileInput').click());
  document.getElementById('partFileInput').addEventListener('change', function () {
    if (this.files.length > 0) {
      const file = this.files[0];
      part.files.unshift({
        name: file.name,
        date: D.today,
        uploadedBy: 'You',
        size: (file.size / 1024).toFixed(0) + ' KB'
      });
      window.renderPartDetail(container, partId);
    }
  });

  // Render charts after DOM insert
  setTimeout(() => {
    renderShipChart(shipments);
    renderCapChart(orders, weeklyCapacity);
  }, 50);

  function renderShipChart(shipments) {
    const canvas = document.getElementById('shipChart');
    if (!canvas) return;
    const sorted = [...shipments].sort((a, b) => a.date.localeCompare(b.date));
    const labels = sorted.map(s => getWeekLabel(s.date));
    const qtys = sorted.map(s => s.qty / 1000000);

    new Chart(canvas.getContext('2d'), {
      type: 'bar',
      data: {
        labels,
        datasets: [{ label: 'Shipped (M)', data: qtys, backgroundColor: 'rgba(27,108,168,0.8)', borderRadius: 6, maxBarThickness: 36 }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: (ctx) => `${fmt(sorted[ctx.dataIndex].qty)} PC` } } },
        scales: { y: { beginAtZero: true, title: { display: true, text: 'Millions', font: { size: 11 } }, grid: { color: 'rgba(0,0,0,0.05)' } }, x: { grid: { display: false } } }
      }
    });
  }

  function renderCapChart(orders, capacity) {
    const canvas = document.getElementById('capChart');
    if (!canvas) return;

    const weekBuckets = {};
    orders.forEach(o => {
      const wk = getWeekKey(o.dueDate);
      const label = getWeekLabel(o.dueDate);
      if (!weekBuckets[wk]) weekBuckets[wk] = { label, qty: 0, week: wk };
      weekBuckets[wk].qty += o.openQty;
    });

    const sorted = Object.values(weekBuckets).sort((a, b) => a.week - b.week);
    const labels = sorted.map(w => w.label);
    const demands = sorted.map(w => w.qty / 1000000);
    const capLine = sorted.map(() => capacity / 1000000);

    new Chart(canvas.getContext('2d'), {
      type: 'bar',
      data: {
        labels,
        datasets: [
          { label: 'Demand (M)', data: demands, backgroundColor: demands.map((d, i) => d > capLine[i] ? 'rgba(231,76,60,0.7)' : 'rgba(139,197,63,0.7)'), borderRadius: 6, maxBarThickness: 36 },
          { label: 'Capacity', data: capLine, type: 'line', borderColor: 'rgba(27,108,168,0.8)', borderWidth: 2, borderDash: [6, 3], pointRadius: 0, fill: false }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: 'top', labels: { boxWidth: 12, font: { size: 11 } } } },
        scales: { y: { beginAtZero: true, title: { display: true, text: 'Millions', font: { size: 11 } }, grid: { color: 'rgba(0,0,0,0.05)' } }, x: { grid: { display: false } } }
      }
    });
  }
};
