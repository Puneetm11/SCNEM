<%- include('../partials/header') %>

<div class="page-container">
  <div class="page-header">
    <div>
      <h1 class="page-title">Manage Exit Requests</h1>
      <p class="page-subtitle">Review, approve or reject student exit passes</p>
    </div>
  </div>

  <!-- Filter Tabs -->
  <div class="filter-tabs">
    <a href="/admin/requests?status=all" class="filter-tab <%= filter === 'all' ? 'active' : '' %>">All</a>
    <a href="/admin/requests?status=pending" class="filter-tab <%= filter === 'pending' ? 'active' : '' %>">⏳ Pending</a>
    <a href="/admin/requests?status=approved" class="filter-tab <%= filter === 'approved' ? 'active' : '' %>">✓ Approved</a>
    <a href="/admin/requests?status=rejected" class="filter-tab <%= filter === 'rejected' ? 'active' : '' %>">✕ Rejected</a>
  </div>

  <div class="section-card">
    <% if (requests.length === 0) { %>
      <div class="empty-state">
        <div class="empty-icon">📭</div>
        <p>No requests found for this filter.</p>
      </div>
    <% } else { %>
      <div class="table-wrapper">
        <table class="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Student</th>
              <th>Roll No</th>
              <th>Destination</th>
              <th>Exit</th>
              <th>Return</th>
              <th>Submitted</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <% requests.forEach(req => { %>
              <tr class="<%= req.is_late_exit ? 'row-highlight' : '' %>">
                <td><span class="req-id">#<%= req.id %></span></td>
                <td><strong><%= req.student_name %></strong><br><small><%= req.hostel_room %></small></td>
                <td><code><%= req.roll_no %></code></td>
                <td><%= req.destination %></td>
                <td><%= req.exit_time %><% if (req.is_late_exit) { %> 🌙<% } %></td>
                <td><%= req.expected_return %></td>
                <td class="td-date"><%= new Date(req.created_at).toLocaleDateString('en-IN') %></td>
                <td><span class="badge badge-<%= req.status %>"><%= req.status %></span></td>
                <td><a href="/admin/request/<%= req.id %>" class="btn btn-ghost btn-sm">Review</a></td>
              </tr>
            <% }) %>
          </tbody>
        </table>
      </div>
    <% } %>
  </div>
</div>

<%- include('../partials/footer') %>
