<script setup lang="ts">
import { sampleInventoryOverview } from '@/lib/sample-data'
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">Inventory Management</h1>
        <p class="page-subtitle">Preview warehouse stock, low inventory risk, and active SKUs.</p>
      </div>
      <div class="badge badge-warning">Sample Data</div>
    </div>

    <div class="grid-4" style="margin-bottom: 1.5rem">
      <div class="card stat-card blue">
        <div class="stat-label">Warehouses</div>
        <div class="stat-value">{{ sampleInventoryOverview.warehouses }}</div>
      </div>
      <div class="card stat-card green">
        <div class="stat-label">Active SKUs</div>
        <div class="stat-value">{{ sampleInventoryOverview.activeSkus }}</div>
      </div>
      <div class="card stat-card yellow">
        <div class="stat-label">Low Stock Items</div>
        <div class="stat-value">{{ sampleInventoryOverview.lowStockItems }}</div>
      </div>
      <div class="card stat-card purple">
        <div class="stat-label">Reserved Units</div>
        <div class="stat-value">{{ sampleInventoryOverview.reservedUnits }}</div>
      </div>
    </div>

    <div class="card">
      <h3 style="margin-bottom: 1rem">Inventory Snapshot</h3>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>SKU</th>
              <th>Product</th>
              <th>Category</th>
              <th>Warehouse</th>
              <th>Available</th>
              <th>Reorder Point</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="product in sampleInventoryOverview.products" :key="product.sku">
              <td style="font-family: 'JetBrains Mono', monospace">{{ product.sku }}</td>
              <td>{{ product.name }}</td>
              <td>{{ product.category }}</td>
              <td>{{ product.warehouse }}</td>
              <td>{{ product.available }}</td>
              <td>
                <span class="badge" :class="product.available <= product.reorderPoint ? 'badge-warning' : 'badge-success'">
                  {{ product.reorderPoint }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
