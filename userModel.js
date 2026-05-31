<%- include('../partials/header') %>

<div class="page-container">
  <div class="page-header">
    <h1 class="page-title">Gate Activity Logs</h1>
    <p class="page-subtitle">All entry and exit scan records</p>
  </div>

  <div class="section-card">
    <% if (logs.length === 0) { %>
      <div class="empty-state">
        <div class="empty-icon">📋</div>
        <p>No gate activity recorded yet.</p>
      </div>
    <% } else { %>
      <div class="table-wrapper">
        <table class="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Student</th>
              <th>Roll No.</th>
              <th>Destination</th>
              <th>Type</th>
              <th>Gate</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            <% logs.forEach((log, i) => { %>
            <tr>
              <td><%= i + 1 %></td>
              <td><%= log.student_name %></td>
              <td><code><%= log.roll_no %></code></td>
              <td><%= log.destination %></td>
              <td>
                <span class="badge badge-<%= log.scan_type === 'exit' ? 'warning' : 'approved' %>">
                  <%= log.scan_type === 'exit' ? '🚪 EXIT' : '🏠 ENTRY' %>
                </span>
              </td>
              <td><%= log.gate_number %></td>
              <td><%= new Date(log.scan_time).toLocaleString('en-IN') %></td>
            </tr>
            <% }) %>
          </tbody>
        </table>
      </div>
    <% } %>
  </div>
</div>

<%- include('../partials/footer') %>
