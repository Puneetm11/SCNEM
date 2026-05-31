<nav class="navbar">
  <div class="nav-brand">
    <a href="/" class="brand-link">
      <div class="brand-icon">◈</div>
      <span class="brand-text">SC<span>NEM</span></span>
    </a>
  </div>

  <div class="nav-links">
    <% if (user) { %>
      <% if (user.role === 'student') { %>
        <a href="/student/dashboard" class="nav-link">Dashboard</a>
        <a href="/student/request/new" class="nav-link nav-cta">+ New Request</a>
        <a href="/student/requests" class="nav-link">My Passes</a>
        <a href="/student/profile" class="nav-link">Profile</a>
      <% } else if (user.role === 'admin') { %>
        <a href="/admin/dashboard" class="nav-link">Dashboard</a>
        <a href="/admin/requests?status=pending" class="nav-link">Pending</a>
        <a href="/admin/requests" class="nav-link">Requests</a>
        <a href="/admin/students" class="nav-link">Students</a>
        <a href="/admin/logs" class="nav-link">Logs</a>
        <a href="/admin/alerts" class="nav-link">Alerts</a>
      <% } else if (user.role === 'guard') { %>
        <a href="/guard/scan" class="nav-link">Scan QR</a>
      <% } %>

      <div class="nav-divider"></div>
      <div class="nav-user-info">
        <span class="nav-role-badge nav-role-<%= user.role %>"><%= user.role %></span>
        <span class="nav-username"><%= user.name.split(' ')[0] %></span>
      </div>
      <a href="/logout" class="nav-link nav-logout">Logout</a>
    <% } else { %>
      <a href="/login" class="nav-link">Login</a>
      <a href="/register" class="nav-link nav-cta">Register</a>
    <% } %>

    <button class="theme-toggle" id="themeToggle" title="Toggle dark/light mode">
      <span class="theme-icon">☽</span>
    </button>
  </div>
</nav>
