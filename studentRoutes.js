<%- include('../partials/header') %>

<div class="page-container page-narrow">
  <div class="page-header">
    <div>
      <h1 class="page-title">Request #<%= request.id %></h1>
      <p class="page-subtitle">Submitted: <%= new Date(request.created_at).toLocaleString('en-IN') %></p>
    </div>
    <a href="/admin/requests" class="btn btn-ghost">← Back</a>
  </div>

  <% if (request.is_late_exit) { %>
  <div class="late-exit-banner">
    <span>🌙</span>
    <strong>LATE EXIT REQUEST</strong> — This exit is scheduled after 10:00 PM. Requires careful consideration.
  </div>
  <% } %>

  <!-- Student Info -->
  <div class="detail-card">
    <h3 class="detail-card-title">Student Information</h3>
    <div class="detail-rows">
      <div class="detail-row">
        <span class="detail-key">Name</span>
        <span class="detail-val"><strong><%= request.student_name %></strong></span>
      </div>
      <div class="detail-row">
        <span class="detail-key">Roll No.</span>
        <span class="detail-val"><code><%= request.roll_no %></code></span>
      </div>
      <div class="detail-row">
        <span class="detail-key">Department</span>
        <span class="detail-val"><%= request.department %></span>
      </div>
      <div class="detail-row">
        <span class="detail-key">Hostel Room</span>
        <span class="detail-val"><%= request.hostel_room %></span>
      </div>
      <div class="detail-row">
        <span class="detail-key">Phone</span>
        <span class="detail-val"><%= request.phone || 'N/A' %></span>
      </div>
    </div>
  </div>

  <!-- Request Info -->
  <div class="detail-card">
    <h3 class="detail-card-title">Exit Request Details</h3>
    <div class="detail-rows">
      <div class="detail-row">
        <span class="detail-key">Reason</span>
        <span class="detail-val"><%= request.reason %></span>
      </div>
      <div class="detail-row">
        <span class="detail-key">Destination</span>
        <span class="detail-val"><%= request.destination %></span>
      </div>
      <div class="detail-row">
        <span class="detail-key">Exit Time</span>
        <span class="detail-val">
          <%= request.exit_time %>
          <% if (request.is_late_exit) { %><span class="badge badge-warning">🌙 After 10 PM</span><% } %>
        </span>
      </div>
      <div class="detail-row">
        <span class="detail-key">Expected Return</span>
        <span class="detail-val"><%= request.expected_return %></span>
      </div>
      <div class="detail-row">
        <span class="detail-key">Status</span>
        <span class="detail-val"><span class="badge badge-<%= request.status %>"><%= request.status.toUpperCase() %></span></span>
      </div>
    </div>
  </div>

  <!-- Action Panel (only if pending) -->
  <% if (request.status === 'pending') { %>
  <div class="action-panel">
    <h3 class="action-panel-title">Admin Decision</h3>

    <div class="action-buttons">
      <!-- Approve -->
      <form action="/admin/request/<%= request.id %>/approve" method="POST" class="action-form">
        <button type="submit" class="btn btn-approve btn-large">
          ✓ Approve & Generate QR Pass
        </button>
      </form>

      <!-- Reject -->
      <div class="reject-form-wrap">
        <form action="/admin/request/<%= request.id %>/reject" method="POST" class="action-form">
          <div class="form-group">
            <label class="form-label">Rejection Reason <span class="required">*</span></label>
            <textarea
              name="remark"
              class="form-input form-textarea"
              placeholder="e.g., Insufficient reason, late hours not permitted for freshers..."
              rows="2"
              required
              minlength="5"
            ></textarea>
          </div>
          <button type="submit" class="btn btn-reject btn-large">✕ Reject Request</button>
        </form>
      </div>
    </div>
  </div>
  <% } %>

  <!-- Approved QR -->
  <% if (request.status === 'approved' && request.qr_code) { %>
  <div class="detail-card qr-admin-card">
    <h3 class="detail-card-title">✅ Approved — QR Pass Generated</h3>
    <div class="qr-wrapper">
      <img src="<%= request.qr_code %>" alt="QR Code" class="qr-image" />
    </div>
    <p class="qr-instructions">Approved by: <strong><%= request.admin_name %></strong></p>
    <div class="qr-verify-link">
      <a href="/guard/verify/<%= request.qr_token %>" target="_blank" class="btn btn-ghost btn-sm">
        🔗 Simulate Guard Scan
      </a>
    </div>
  </div>
  <% } %>

  <!-- Gate Logs -->
  <% if (logs && logs.length > 0) { %>
  <div class="section-card">
    <h3 class="section-title">Gate Scan History</h3>
    <div class="table-wrapper">
      <table class="data-table">
        <thead>
          <tr><th>Type</th><th>Gate</th><th>Time</th><th>Notes</th></tr>
        </thead>
        <tbody>
          <% logs.forEach(log => { %>
          <tr>
            <td><span class="badge badge-<%= log.scan_type === 'exit' ? 'warning' : 'approved' %>">
              <%= log.scan_type === 'exit' ? '🚪 EXIT' : '🏠 ENTRY' %>
            </span></td>
            <td><%= log.gate_number %></td>
            <td><%= new Date(log.scan_time).toLocaleString('en-IN') %></td>
            <td><%= log.notes || '—' %></td>
          </tr>
          <% }) %>
        </tbody>
      </table>
    </div>
  </div>
  <% } %>
</div>

<%- include('../partials/footer') %>
