<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title><%= title %></title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css" />
</head>
<body>

<%- include('./navbar') %>

<div class="flash-container">
  <% if (success && success.length) { %>
    <div class="flash flash-success"><span class="flash-icon">✓</span> <%= success %></div>
  <% } %>
  <% if (error && error.length) { %>
    <div class="flash flash-error"><span class="flash-icon">✕</span> <%= error %></div>
  <% } %>
</div>

<main class="main-content">
