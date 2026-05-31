<%- include('../partials/header') %>

<div class="page-container">
  <div class="page-header">
    <div>
      <h1 class="page-title">Admin Dashboard</h1>
      <p class="page-subtitle">Smart College Night Exit Monitoring System</p>
    </div>
    <% if (alertCount > 0) { %>
      <a href="/admin/alerts" class="btn btn-warning">
        🔔 <%= alertCount %> Alert<%= alertCount > 1 ? 's' : '' %>
      </a>
    <% } %>
  </div>

  <!-- Stats Grid -->
  <div class="stats-grid stats-grid-6">
    <div class="stat-card">
      <div class="stat-value"><%= stats.total %></div>
      <div class="stat-label">Total Requests</div>
    </div>
    <div class="stat-card stat-pending">
      <div class="stat-value"><%= stats.pending %></div>
      <div class="stat-label">Pending</div>
    </div>
    <div class="stat-card stat-approved">
      <div class="stat-value"><%= stats.approved %></div>
      <div class="stat-label">Approved</div>
    </div>
    <div class="stat-card stat-rejected">
      <div class="stat-value"><%= stats.rejected %></div>
      <div class="stat-label">Rejected</div>
    </div>
    <div class="stat-card stat-warning">
      <div class="stat-value"><%= stats.lateExits %></div>
      <div class="stat-label">🌙 Late Exits</div>
    </div>
    <div class="stat-card stat-today">
      <div class="stat-value"><%= stats.today %></div>
      <div class="stat-label">Today</div>
    </div>
  </div>

  <div class="admin-grid">
    <!-- Pending Requests -->
    <div class="section-card">
      <div class="section-header">
        <h2 class="section-title">⏳ Pending Approvals</h2>
        <a href="/admin/requests?status=pending" class="btn btn-ghost btn-sm">View All</a>
      </div>

      <% if (pendingRequests.length === 0) { %>
        <div class="empty-state small">
          <p>✓ No pending requests</p>
        </div>
      <% } else { %>
        <div class="pending-list">
          <% pendingRequests.forEach(req => { %>
            <div class="pending-item <%= req.is_late_exit ? 'pending-late' : '' %>">
              <div class="pending-info">
                <div class="pending-name"><%= req.student_name %> <span class="pending-roll">(<%= req.roll_no %>)</span></div>
                <div class="pending-meta">
                  <%= req.destination %> &bull; Exit: <%= req.exit_time %>
                  <% if (req.is_late_exit) { %><span class="late-tag">🌙 LATE</span><% } %>
                </div>
              </div>
              <a href="/admin/request/<%= req.id %>" class="btn btn-primary btn-sm">Review</a>
            </div>
          <% }) %>
        </div>
      <% } %>
    </div>

    <!-- Recent Activity Logs -->
    <div class="section-card">
      <div class="section-header">
        <h2 class="section-title">📋 Recent Gate Activity</h2>
        <a href="/admin/logs" class="btn btn-ghost btn-sm">View All</a>
      </div>

      <% if (recentLogs.length === 0) { %>
        <div class="empty-state small"><p>No gate activity yet</p></div>
      <% } else { %>
        <div class="log-list">
          <% recentLogs.forEach(log => { %>
            <div class="log-item">
              <span class="log-type log-<%= log.scan_type %>">
                <%= log.scan_type === 'exit' ? '🚪' : '🏠' %> <%= log.scan_type.toUpperCase() %>
              </span>
              <span class="log-student"><%= log.student_name %></span>
              <span class="log-time"><%= new Date(log.scan_time).toLocaleTimeString('en-IN') %></span>
            </div>
          <% }) %>
        </div>
      <% } %>
    </div>
  </div>

  <!-- Unread Alerts -->
  <% if (unreadAlerts.length > 0) { %>
  <div class="section-card alert-section">
    <div class="section-header">
      <h2 class="section-title">🔔 Unread Alerts</h2>
      <form action="/admin/alerts/read-all" method="POST" style="display:inline">
        <button type="submit" class="btn btn-ghost btn-sm">Mark All Read</button>
      </form>
    </div>
    <div class="alert-list">
      <% unreadAlerts.slice(0, 5).forEach(alert => { %>
        <div class="alert-item alert-<%= alert.alert_type.toLowerCase() %>">
          <div class="alert-msg"><%= alert.message %></div>
          <div class="alert-meta"><%= alert.student_name %> &bull; <%= new Date(alert.created_at).toLocaleString('en-IN') %></div>
        </div>
      <% }) %>
    </div>
  </div>
  <% } %>
</div>

<%- include('../partials/footer') %>
