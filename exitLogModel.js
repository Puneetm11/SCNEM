<%- include('../partials/header') %>

<div class="page-container">
  <div class="page-header">
    <div>
      <h1 class="page-title">System Alerts</h1>
      <p class="page-subtitle">Late exits, overdue returns, gate scans</p>
    </div>
    <% if (alertCount > 0) { %>
    <form action="/admin/alerts/read-all" method="POST">
      <button type="submit" class="btn btn-ghost">✓ Mark All Read</button>
    </form>
    <% } %>
  </div>

  <div class="section-card">
    <% if (alerts.length === 0) { %>
      <div class="empty-state">
        <div class="empty-icon">🔔</div>
        <p>No alerts yet.</p>
      </div>
    <% } else { %>
      <div class="alert-list-full">
        <% alerts.forEach(alert => { %>
        <div class="alert-item-full <%= alert.is_read ? 'alert-read' : 'alert-unread' %> alert-type-<%= alert.alert_type.toLowerCase() %>">
          <div class="alert-dot"></div>
          <div class="alert-body">
            <div class="alert-msg"><%= alert.message %></div>
            <div class="alert-meta">
              <strong><%= alert.student_name %></strong> (<%= alert.roll_no %>)
              &bull; <%= new Date(alert.created_at).toLocaleString('en-IN') %>
              <span class="badge badge-<%= alert.is_read ? 'pending' : 'approved' %>">
                <%= alert.is_read ? 'Read' : 'Unread' %>
              </span>
            </div>
          </div>
        </div>
        <% }) %>
      </div>
    <% } %>
  </div>
</div>

<%- include('../partials/footer') %>
