<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">Settings</h1>
        <p class="page-subtitle">Static preview of user preferences, notifications, and platform configuration.</p>
      </div>
      <div class="badge badge-warning">Sample Data</div>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3 style="margin-bottom: 1rem">Profile Preferences</h3>
        <div style="display: grid; gap: 0.75rem">
          <label><input type="checkbox" checked /> Email alerts enabled</label>
          <label><input type="checkbox" checked /> Weekly KPI digest</label>
          <label><input type="checkbox" /> Dark fleet map labels</label>
        </div>
      </div>

      <div class="card">
        <h3 style="margin-bottom: 1rem">System Defaults</h3>
        <div style="display: grid; gap: 0.75rem">
          <div><strong>Region:</strong> Pakistan</div>
          <div><strong>Currency:</strong> PKR</div>
          <div><strong>Tracking Refresh:</strong> 30 seconds</div>
          <div><strong>Order Retention:</strong> 12 months</div>
        </div>
      </div>
    </div>
  </div>
</template>
