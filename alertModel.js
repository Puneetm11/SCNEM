<%- include('../partials/header') %>

<div class="page-container">
  <div class="page-header">
    <div>
      <h1 class="page-title">Registered Students</h1>
      <p class="page-subtitle">All active student accounts</p>
    </div>
  </div>

  <div class="section-card">
    <div class="table-wrapper">
      <table class="data-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Roll No.</th>
            <th>Department</th>
            <th>Year</th>
            <th>Hostel Room</th>
            <th>Phone</th>
            <th>Joined</th>
          </tr>
        </thead>
        <tbody>
          <% students.forEach((s, i) => { %>
          <tr>
            <td><%= i + 1 %></td>
            <td><strong><%= s.name %></strong><br><small><%= s.email %></small></td>
            <td><code><%= s.roll_no %></code></td>
            <td><%= s.department %></td>
            <td><%= s.year %></td>
            <td><%= s.hostel_room %></td>
            <td><%= s.phone || 'N/A' %></td>
            <td><%= new Date(s.created_at).toLocaleDateString('en-IN') %></td>
          </tr>
          <% }) %>
        </tbody>
      </table>
    </div>
  </div>
</div>

<%- include('../partials/footer') %>
