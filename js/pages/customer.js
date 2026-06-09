/* ============================================================
   Customer Page
   ============================================================ */

window.renderCustomerPage = function (container, customerId) {
  const { D, TODAY, fmt, fmtD, fmtP, pct, parseDate, shortDate, getCustomer, getPartsByCustomer, getOrdersByPart, getShipmentsByPart, getMoldsByPart, getPartWeeklyCapacity } = window.APP;

  const cust = getCustomer(customerId);
  if (!cust) { container.innerHTML = '<p>Customer not found.</p>'; return; }

  const parts = getPartsByCustomer(customerId);
  const today = TODAY.getTime();

  // Calculate metrics
  let totalOpenValue = 0, totalPastDue = 0, ytdShipRevenue = 0, totalCapacity = 0;
  parts.forEach(p => {
    getOrdersByPart(p.id).forEach(o => {
      totalOpenValue += o.openQty * o.pricePerPc;
      if (parseDate(o.dueDate).getTime() < today && o.openQty > 0) {
        totalPastDue += o.openQty * o.pricePerPc;
      }
    });
    getShipmentsByPart(p.id).forEach(s => { ytdShipRevenue += s.revenue; });
    totalCapacity += getPartWeeklyCapacity(p.id);
  });

  let html = '';

  // Customer header
  html += `<div class="part-header">
    <div class="part-header-info">
      <div class="part-header-title">${cust.name}</div>
      <div class="part-header-meta">
        <span><span class="meta-label">Contact</span><span class="meta-value">${cust.contact}</span></span>
        <span><span class="meta-label">Email</span><span class="meta-value">${cust.email}</span></span>
        <span><span class="meta-label">Phone</span><span class="meta-value">${cust.phone}</span></span>
        <span><span class="meta-label">OTD</span><span class="meta-value">${cust.otdPct}%</span></span>
      </div>
    </div>
  </div>`;

  // KPIs
  html += '<div class="kpi-grid">';
  html += `<div class="kpi-card">
    <div class="kpi-top"><span class="kpi-label">Open Orders</span><div class="kpi-icon"><span class="material-icons-round">request_quote</span></div></div>
    <div class="kpi-value">${fmtD(totalOpenValue)}</div>
    <div class="kpi-sub">${parts.reduce((s, p) => s + getOrdersByPart(p.id).length, 0)} order lines</div>
  </div>`;
  html += `<div class="kpi-card">
    <div class="kpi-top"><span class="kpi-label">Past Due</span><div class="kpi-icon"><span class="material-icons-round">warning</span></div></div>
    <div class="kpi-value">${fmtD(totalPastDue)}</div>
    <div class="kpi-sub">${totalPastDue > 0 ? '<span class="negative">Action required</span>' : '<span class="positive">All current</span>'}</div>
  </div>`;
  html += `<div class="kpi-card">
    <div class="kpi-top"><span class="kpi-label">YTD Revenue</span><div class="kpi-icon"><span class="material-icons-round">trending_up</span></div></div>
    <div class="kpi-value">${fmtD(ytdShipRevenue)}</div>
    <div class="kpi-sub">From shipments</div>
  </div>`;
  html += `<div class="kpi-card">
    <div class="kpi-top"><span class="kpi-label">Weekly Capacity</span><div class="kpi-icon"><span class="material-icons-round">precision_manufacturing</span></div></div>
    <div class="kpi-value">${fmt(totalCapacity)} PC</div>
    <div class="kpi-sub">All molds combined</div>
  </div>`;
  html += '</div>';

  // Parts table
  html += `<div class="card" style="margin-bottom:20px">
    <div class="card-header"><span class="material-icons-round card-icon">category</span><h2>Parts</h2><span class="badge">${parts.length} parts</span></div>
    <div class="card-body"><div class="table-wrap"><table class="data-table"><thead><tr>
      <th>Part No</th><th>Description</th><th class="num">Open Qty</th><th class="num">Open Value</th><th class="num">Past Due</th><th class="num">Weekly Cap</th><th class="num">FG Inv</th><th>Status</th>
    </tr></thead><tbody>`;

  parts.forEach(p => {
    const orders = getOrdersByPart(p.id);
    const openQty = orders.reduce((s, o) => s + o.openQty, 0);
    const openValue = orders.reduce((s, o) => s + o.openQty * o.pricePerPc, 0);
    const pastDueQty = orders.reduce((s, o) => {
      if (parseDate(o.dueDate).getTime() < today && o.openQty > 0) return s + o.openQty;
      return s;
    }, 0);
    const cap = getPartWeeklyCapacity(p.id);
    const hasNeedsResp = p.notes.some(n => n.status === 'needs-response');
    const statusHtml = hasNeedsResp
      ? '<span class="status-pill needs-response">Needs Response</span>'
      : '<span class="status-pill active">Active</span>';

    html += `<tr onclick="window.APP.navigate('#/part/${p.id}')">
      <td><strong>${p.partNumber}</strong></td>
      <td>${p.description}</td>
      <td class="num">${fmt(openQty)}</td>
      <td class="num">${fmtD(openValue)}</td>
      <td class="num" style="${pastDueQty > 0 ? 'color:var(--red-500);font-weight:600' : ''}">${pastDueQty > 0 ? fmt(pastDueQty) : '—'}</td>
      <td class="num">${fmt(cap)}</td>
      <td class="num">${fmt(p.fgInventory)}</td>
      <td>${statusHtml}</td>
    </tr>`;
  });

  html += '</tbody></table></div></div></div>';

  // Notes section
  html += `<div class="card" style="margin-bottom:20px">
    <div class="card-header"><span class="material-icons-round card-icon">sticky_note_2</span><h2>Customer Notes</h2><span class="badge">${cust.notes.length}</span></div>
    <div class="card-body">`;

  if (cust.notes.length === 0) {
    html += '<p style="font-size:0.85rem;color:var(--gray-500)">No notes yet.</p>';
  } else {
    cust.notes.forEach(n => {
      html += `<div class="note-card ${n.status}">
        <div class="note-header">
          <span class="note-user">${n.user}</span>
          <span>${shortDate(n.date)}</span>
          ${n.status === 'needs-response' ? '<span class="note-status"><span class="status-pill needs-response">Needs Response</span></span>' : ''}
        </div>
        <div class="note-text">${n.text}</div>`;
      n.replies.forEach(r => {
        html += `<div class="note-reply">
          <div class="note-header"><span class="note-user">${r.user}</span><span>${shortDate(r.date)}</span></div>
          <div class="note-text">${r.text}</div>
        </div>`;
      });
      html += '</div>';
    });
  }

  html += `<div class="add-note-form">
    <textarea id="custNoteInput" placeholder="Add a note about this customer..."></textarea>
    <button class="btn btn-primary btn-sm" id="addCustNoteBtn"><span class="material-icons-round">send</span></button>
  </div>`;
  html += '</div></div>';

  // Files section
  html += `<div class="card">
    <div class="card-header"><span class="material-icons-round card-icon">attach_file</span><h2>Files</h2><span class="badge" id="custFilesBadge">${cust.files.length}</span></div>
    <div class="card-body">`;

  cust.files.forEach(f => {
    html += `<div class="file-item">
      <span class="material-icons-round">description</span>
      <span class="file-name">${f.name}</span>
      <span class="file-meta">${f.uploadedBy} · ${shortDate(f.date)} · ${f.size}</span>
    </div>`;
  });

  html += `<div class="file-upload-area" id="custFileUploadArea">
    <span class="material-icons-round" style="font-size:24px;display:block;margin-bottom:4px">cloud_upload</span>
    Click or drag files here to upload
    <input type="file" id="custFileInput" style="display:none">
  </div>`;
  html += '</div></div>';

  container.innerHTML = html;

  // Add note handler
  document.getElementById('addCustNoteBtn').addEventListener('click', function () {
    const textarea = document.getElementById('custNoteInput');
    const text = textarea.value.trim();
    if (!text) return;
    cust.notes.unshift({
      id: 'N' + Date.now(),
      date: D.today,
      user: 'You',
      text: text,
      status: '',
      replies: []
    });
    window.renderCustomerPage(container, customerId);
  });

  // File upload handler
  const uploadArea = document.getElementById('custFileUploadArea');
  const fileInput = document.getElementById('custFileInput');

  uploadArea.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', function () {
    if (this.files.length > 0) {
      const file = this.files[0];
      cust.files.unshift({
        name: file.name,
        date: D.today,
        uploadedBy: 'You',
        size: (file.size / 1024).toFixed(0) + ' KB'
      });
      window.renderCustomerPage(container, customerId);
    }
  });
};
