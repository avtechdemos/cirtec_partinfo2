/* ============================================================
   Future Additions Page
   ============================================================ */

window.renderFuture = function (container) {
  let html = '';

  html += '<h1 class="page-title">Planned Features</h1>';
  html += '<p class="page-subtitle">These features are planned for future releases of the Customer & Part Info system</p>';

  const features = [
    {
      icon: 'task_alt',
      title: 'Action Items with Ownership',
      desc: 'Formalized action items with assigned owners, due dates, and status tracking. Automatic escalation when items are overdue. Integrates with the daily email digest.'
    },
    {
      icon: 'dashboard_customize',
      title: 'Role-Based Dashboards',
      desc: 'Customized landing pages for each department — Sales sees customer health and open issues, Production sees capacity and mold status, Planning sees demand pipeline and material coverage.'
    },
    {
      icon: 'star',
      title: 'Favorites & Watchlists',
      desc: 'Pin your most-used customers and parts for quick access. Watch specific items to receive notifications when orders, inventory, or status changes occur.'
    },
    {
      icon: 'api',
      title: 'API & System Integrations',
      desc: 'REST API for connecting to other internal systems. Direct integration with ShopWorX ERP and CMMS for real-time data feeds. Webhook support for external notifications.'
    },
    {
      icon: 'schedule_send',
      title: 'Automated Scheduled Reports',
      desc: 'Configure recurring reports delivered via email — daily summaries, weekly capacity reports, monthly customer scorecards. Custom date ranges and filtering.'
    },
    {
      icon: 'history',
      title: 'Advanced Audit Trail',
      desc: 'Complete history of all changes — price changes, order modifications, mold configurations, inventory adjustments. Searchable and filterable by user, date, and entity.'
    },
    {
      icon: 'notifications',
      title: 'Real-Time Notifications',
      desc: 'Push notifications for critical events — new overdue orders, mold PM thresholds crossed, notes requiring response. Available via email, Microsoft Teams, and in-app.'
    },
    {
      icon: 'analytics',
      title: 'Trend Analysis & Forecasting',
      desc: 'Historical trend charts for demand, capacity utilization, and material consumption. Predictive analytics for inventory planning and capacity requirements.'
    },
    {
      icon: 'groups',
      title: 'Multi-User Collaboration',
      desc: 'Real-time note threading with @mentions. Department tagging for cross-functional visibility. Read receipts on critical communications.'
    },
    {
      icon: 'phone_android',
      title: 'Mobile App',
      desc: 'Native mobile application for on-the-go access to customer and part information. Push notifications and quick-entry for notes and status updates from the plant floor.'
    }
  ];

  html += '<div class="card"><div class="card-body" style="padding:0"><ul class="future-list">';

  features.forEach(f => {
    html += `<li class="future-item">
      <div class="future-icon"><span class="material-icons-round">${f.icon}</span></div>
      <div>
        <div class="future-title">${f.title}</div>
        <div class="future-desc">${f.desc}</div>
      </div>
    </li>`;
  });

  html += '</ul></div></div>';

  container.innerHTML = html;
};
