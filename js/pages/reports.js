/* ============================================================
   Reports Page (Mockup)
   ============================================================ */

window.renderReports = function (container) {
  let html = '';

  html += '<h1 class="page-title">Reports</h1>';
  html += '<p class="page-subtitle">Report templates for daily operations review and management reporting</p>';

  // Daily Review Email mockup
  html += `<div class="card report-mockup" style="margin-bottom:20px">
    <div class="coming-soon-overlay">Coming Soon</div>
    <div class="card-header"><span class="material-icons-round card-icon">email</span><h2>Daily Review Email</h2></div>
    <div class="card-body">
      <div style="padding:20px;background:var(--gray-100);border-radius:var(--radius-sm);font-size:0.82rem;color:var(--gray-700)">
        <div style="font-weight:700;font-size:0.95rem;margin-bottom:12px;color:var(--gray-900)">Daily Operations Summary — Jun 9, 2026</div>
        <div style="margin-bottom:10px"><strong>Overdue Orders:</strong> 3 lines across 2 customers totaling $4,530</div>
        <div style="margin-bottom:10px"><strong>Needs Response:</strong> 5 notes awaiting reply</div>
        <div style="margin-bottom:10px"><strong>Mold Alerts:</strong> 2 molds below 20% PM remaining</div>
        <div style="margin-bottom:10px"><strong>Low Inventory:</strong> 1 part below 3 days supply</div>
        <div style="border-top:1px solid var(--gray-300);padding-top:10px;margin-top:10px;font-size:0.75rem;color:var(--gray-500)">
          This automated email would be sent every morning at 6:00 AM to the distribution list.
        </div>
      </div>
    </div>
  </div>`;

  // Past Due Report mockup
  html += `<div class="card report-mockup" style="margin-bottom:20px">
    <div class="coming-soon-overlay">Coming Soon</div>
    <div class="card-header"><span class="material-icons-round card-icon">assignment_late</span><h2>Past Due Summary by Customer</h2></div>
    <div class="card-body">
      <div class="table-wrap"><table class="data-table"><thead><tr>
        <th>Customer</th><th class="num">Past Due Lines</th><th class="num">Past Due Qty</th><th class="num">Past Due Value</th><th>Oldest Due Date</th>
      </tr></thead><tbody>
        <tr style="cursor:default"><td>Baxter Productos Medicos</td><td class="num">1</td><td class="num">1,000,000</td><td class="num">$49,000.00</td><td>May 28, 2026</td></tr>
        <tr style="cursor:default"><td>Boston Scientific Corp</td><td class="num">1</td><td class="num">7,000</td><td class="num">$2,030.00</td><td>May 28, 2026</td></tr>
        <tr style="cursor:default"><td>Stryker Instruments</td><td class="num">1</td><td class="num">20,000</td><td class="num">$2,500.00</td><td>May 28, 2026</td></tr>
      </tbody></table></div>
    </div>
  </div>`;

  // Shipment History Export mockup
  html += `<div class="card report-mockup" style="margin-bottom:20px">
    <div class="coming-soon-overlay">Coming Soon</div>
    <div class="card-header"><span class="material-icons-round card-icon">download</span><h2>Shipment History Export</h2></div>
    <div class="card-body">
      <div style="padding:24px;text-align:center;color:var(--gray-500)">
        <span class="material-icons-round" style="font-size:48px;color:var(--gray-300);display:block;margin-bottom:10px">table_chart</span>
        <p style="font-size:0.85rem">Export shipment data by customer, part, and date range to CSV or Excel format.</p>
        <p style="font-size:0.75rem;margin-top:8px">Includes: Date, Ship ID, Customer, Part, Qty, Revenue, Cost, Margin</p>
        <button class="btn btn-secondary" style="margin-top:14px" disabled>
          <span class="material-icons-round">download</span> Export to Excel
        </button>
      </div>
    </div>
  </div>`;

  // Capacity Report mockup
  html += `<div class="card report-mockup">
    <div class="coming-soon-overlay">Coming Soon</div>
    <div class="card-header"><span class="material-icons-round card-icon">speed</span><h2>Capacity Utilization Report</h2></div>
    <div class="card-body">
      <div style="padding:24px;text-align:center;color:var(--gray-500)">
        <span class="material-icons-round" style="font-size:48px;color:var(--gray-300);display:block;margin-bottom:10px">analytics</span>
        <p style="font-size:0.85rem">Weekly capacity utilization by customer and part with forward-looking demand coverage analysis.</p>
        <button class="btn btn-secondary" style="margin-top:14px" disabled>
          <span class="material-icons-round">download</span> Generate Report
        </button>
      </div>
    </div>
  </div>`;

  container.innerHTML = html;
};
