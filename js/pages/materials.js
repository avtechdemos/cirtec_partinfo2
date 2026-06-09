/* ============================================================
   Material Requirements Page
   ============================================================ */

window.renderMaterials = function (container) {
  const { D, TODAY, fmt, fmtD, parseDate, shortDate, getWeekKey, getWeekLabel, getPart, getCustomer } = window.APP;

  const today = TODAY.getTime();

  // Aggregate material demand from all open orders
  const materialDemand = {};

  D.openOrders.forEach(o => {
    const part = getPart(o.partId);
    if (!part) return;
    const matId = part.materialId;
    const usage = part.materialUsage;
    const lbsNeeded = o.openQty * usage;

    if (!materialDemand[matId]) {
      const mat = D.materials.find(m => m.id === matId);
      materialDemand[matId] = {
        material: mat,
        totalLbs: 0,
        totalPcs: 0,
        parts: new Set(),
        customers: new Set(),
        weeklyDemand: {}
      };
    }

    materialDemand[matId].totalLbs += lbsNeeded;
    materialDemand[matId].totalPcs += o.openQty;
    materialDemand[matId].parts.add(part.partNumber);
    materialDemand[matId].customers.add(part.customerId);

    const wk = getWeekKey(o.dueDate);
    const label = getWeekLabel(o.dueDate);
    if (!materialDemand[matId].weeklyDemand[wk]) {
      materialDemand[matId].weeklyDemand[wk] = { week: wk, label, lbs: 0 };
    }
    materialDemand[matId].weeklyDemand[wk].lbs += lbsNeeded;
  });

  const matList = Object.values(materialDemand).sort((a, b) => b.totalLbs - a.totalLbs);

  // Totals
  const totalLbs = matList.reduce((s, m) => s + m.totalLbs, 0);
  const totalPcs = matList.reduce((s, m) => s + m.totalPcs, 0);
  const uniqueMaterials = matList.length;

  let html = '';

  html += '<h1 class="page-title">Material Requirements</h1>';
  html += '<p class="page-subtitle">Aggregated demand across all open orders — showing shared material usage across customers and parts</p>';

  // KPIs
  html += '<div class="kpi-grid">';
  html += `<div class="kpi-card">
    <div class="kpi-top"><span class="kpi-label">Total Material Needed</span><div class="kpi-icon"><span class="material-icons-round">science</span></div></div>
    <div class="kpi-value">${fmt(Math.ceil(totalLbs))} LBS</div>
    <div class="kpi-sub">For all open orders</div>
  </div>`;
  html += `<div class="kpi-card">
    <div class="kpi-top"><span class="kpi-label">Unique Materials</span><div class="kpi-icon"><span class="material-icons-round">category</span></div></div>
    <div class="kpi-value">${uniqueMaterials}</div>
    <div class="kpi-sub">Silicone compounds</div>
  </div>`;
  html += `<div class="kpi-card">
    <div class="kpi-top"><span class="kpi-label">Total Open Pieces</span><div class="kpi-icon"><span class="material-icons-round">inventory</span></div></div>
    <div class="kpi-value">${fmt(totalPcs)} PC</div>
    <div class="kpi-sub">Driving material demand</div>
  </div>`;
  html += `<div class="kpi-card">
    <div class="kpi-top"><span class="kpi-label">Stock Warnings</span><div class="kpi-icon"><span class="material-icons-round">warning</span></div></div>
    <div class="kpi-value">${matList.filter(m => m.totalLbs > m.material.onHand).length}</div>
    <div class="kpi-sub">${matList.filter(m => m.totalLbs > m.material.onHand).length > 0 ? '<span class="negative">Demand exceeds on-hand</span>' : '<span class="positive">All covered</span>'}</div>
  </div>`;
  html += '</div>';

  // Material summary cards
  html += `<div class="section-header"><span class="material-icons-round">science</span><h2>Material Breakdown</h2></div>`;

  matList.forEach(m => {
    const mat = m.material;
    const stockStatus = m.totalLbs > mat.onHand;
    const stockClass = stockStatus ? 'stock-warning' : 'stock-ok';
    const coveragePct = Math.min((mat.onHand / m.totalLbs) * 100, 100).toFixed(0);

    html += `<div class="card" style="margin-bottom:16px">
      <div class="card-header">
        <span class="material-icons-round card-icon">science</span>
        <h2>${mat.name}</h2>
        <span class="badge">${mat.type} · ${mat.color}</span>
      </div>
      <div class="card-body">
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:16px;margin-bottom:14px">
          <div>
            <div style="font-size:0.68rem;font-weight:600;color:var(--gray-500);text-transform:uppercase;margin-bottom:2px">Total Demand</div>
            <div style="font-size:1.1rem;font-weight:700;color:var(--gray-900)">${fmt(Math.ceil(m.totalLbs))} LBS</div>
          </div>
          <div>
            <div style="font-size:0.68rem;font-weight:600;color:var(--gray-500);text-transform:uppercase;margin-bottom:2px">On Hand</div>
            <div style="font-size:1.1rem;font-weight:700" class="${stockClass}">${fmt(mat.onHand)} LBS</div>
          </div>
          <div>
            <div style="font-size:0.68rem;font-weight:600;color:var(--gray-500);text-transform:uppercase;margin-bottom:2px">Coverage</div>
            <div style="font-size:1.1rem;font-weight:700" class="${stockClass}">${coveragePct}%</div>
          </div>
          <div>
            <div style="font-size:0.68rem;font-weight:600;color:var(--gray-500);text-transform:uppercase;margin-bottom:2px">Used By</div>
            <div style="font-size:1.1rem;font-weight:700;color:var(--gray-900)">${m.parts.size} parts / ${m.customers.size} customers</div>
          </div>
        </div>`;

    // Weekly breakdown
    const weeks = Object.values(m.weeklyDemand).sort((a, b) => a.week - b.week);
    if (weeks.length > 0) {
      html += `<div style="margin-top:10px">
        <div style="font-size:0.72rem;font-weight:600;color:var(--gray-500);margin-bottom:8px;text-transform:uppercase">Weekly Demand Breakdown</div>
        <div class="table-wrap"><table class="data-table"><thead><tr>
          <th>Week Of</th><th class="num">Demand (LBS)</th><th>Bar</th>
        </tr></thead><tbody>`;

      const maxLbs = Math.max(...weeks.map(w => w.lbs));
      weeks.forEach(w => {
        const barPct = (w.lbs / maxLbs) * 100;
        html += `<tr style="cursor:default">
          <td>${w.label}</td>
          <td class="num">${fmt(Math.ceil(w.lbs))}</td>
          <td><div class="progress-bar-wrap" style="width:120px"><div class="progress-bar-fill" style="width:${barPct}%;background:var(--blue-500)"></div></div></td>
        </tr>`;
      });
      html += '</tbody></table></div></div>';
    }

    // Parts using this material
    html += `<div style="margin-top:12px;font-size:0.75rem;color:var(--gray-500)">
      <strong>Parts:</strong> ${[...m.parts].join(', ')}
    </div>`;

    html += '</div></div>';
  });

  container.innerHTML = html;
};
