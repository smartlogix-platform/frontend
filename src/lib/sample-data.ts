import type { AuthUser } from '@/stores/auth'
import type { Order } from '@/stores/order'
import type { Driver } from '@/stores/driver'
import type { KpiSnapshot } from '@/stores/analytics'

export const sampleGuestUser: AuthUser = {
  userId: 'guest-preview-user',
  email: 'preview@smartlogix.demo',
  role: 'ADMIN',
  sessionId: 'guest-preview-session',
}

export const sampleOrders: Order[] = [
  {
    id: 'ord-preview-001',
    order_number: 'ORD-20260605-1001',
    status: 'PENDING',
    total_amount: 45200,
    currency: 'PKR',
    payment_status: 'UNPAID',
    created_at: '2026-06-05T08:15:00.000Z',
    user_id: 'cust-001',
    items: [
      { sku: 'SKU-BOX-100', productName: 'Packaging Boxes', quantity: 20, lineTotal: 12000 },
      { sku: 'SKU-LBL-220', productName: 'Shipping Labels', quantity: 40, lineTotal: 8000 },
    ],
  },
  {
    id: 'ord-preview-002',
    order_number: 'ORD-20260605-1002',
    status: 'SHIPPED',
    total_amount: 87900,
    currency: 'PKR',
    payment_status: 'PAID',
    created_at: '2026-06-04T14:40:00.000Z',
    user_id: 'cust-002',
    items: [
      { sku: 'SKU-CLD-410', productName: 'Cold Chain Container', quantity: 6, lineTotal: 54000 },
      { sku: 'SKU-SNS-015', productName: 'Temperature Sensor', quantity: 10, lineTotal: 33900 },
    ],
  },
  {
    id: 'ord-preview-003',
    order_number: 'ORD-20260605-1003',
    status: 'DELIVERED',
    total_amount: 23150,
    currency: 'PKR',
    payment_status: 'PAID',
    created_at: '2026-06-03T09:20:00.000Z',
    user_id: 'cust-003',
    items: [
      { sku: 'SKU-TAG-515', productName: 'RFID Asset Tags', quantity: 50, lineTotal: 23150 },
    ],
  },
]

export const sampleDrivers: Driver[] = [
  {
    id: 1,
    uuid: 'drv-preview-001',
    employee_code: 'DRV-001',
    full_name: 'Ahsan Raza',
    email: 'ahsan.raza@smartlogix.demo',
    phone: '+92-300-1111111',
    status: 'ACTIVE',
    city: 'Karachi',
    rating: '4.9',
    total_deliveries: 482,
    hire_date: '2024-01-10',
    created_at: '2024-01-10T00:00:00.000Z',
  },
  {
    id: 2,
    uuid: 'drv-preview-002',
    employee_code: 'DRV-002',
    full_name: 'Fatima Noor',
    email: 'fatima.noor@smartlogix.demo',
    phone: '+92-300-2222222',
    status: 'ON_ROUTE',
    city: 'Lahore',
    rating: '4.7',
    total_deliveries: 356,
    hire_date: '2024-03-21',
    created_at: '2024-03-21T00:00:00.000Z',
  },
  {
    id: 3,
    uuid: 'drv-preview-003',
    employee_code: 'DRV-003',
    full_name: 'Usman Tariq',
    email: 'usman.tariq@smartlogix.demo',
    phone: '+92-300-3333333',
    status: 'OFF_DUTY',
    city: 'Islamabad',
    rating: '4.8',
    total_deliveries: 291,
    hire_date: '2024-05-09',
    created_at: '2024-05-09T00:00:00.000Z',
  },
]

export const sampleKpis: KpiSnapshot[] = [
  {
    _id: 'kpi-preview-001',
    period: 'daily',
    date: '2026-06-05T00:00:00.000Z',
    scope: 'PLATFORM',
    orders: {
      total: 1284,
      delivered: 1210,
      cancelled: 28,
      deliveryRate: 98.5,
      totalRevenuePKR: 9845000,
      avgValuePKR: 7667,
    },
    deliveries: { avgMinutes: 42, onTimeRate: 96.8 },
    drivers: { activeCount: 42, avgUtilization: 78.4 },
    vehicles: { activeCount: 31, totalDistanceKm: 1840 },
    computedAt: '2026-06-05T10:00:00.000Z',
  },
]

export const sampleReports = [
  {
    _id: 'rep-preview-001',
    reportType: 'DAILY_SUMMARY',
    requestedBy: sampleGuestUser.userId,
    status: 'COMPLETED',
    createdAt: '2026-06-05T09:00:00.000Z',
    completedAt: '2026-06-05T09:02:30.000Z',
    rowCount: 248,
  },
  {
    _id: 'rep-preview-002',
    reportType: 'DRIVER_PERFORMANCE',
    requestedBy: sampleGuestUser.userId,
    status: 'QUEUED',
    createdAt: '2026-06-05T09:30:00.000Z',
  },
]

export const sampleNotifications = [
  {
    _id: 'notif-preview-001',
    subject: 'Shipment dispatched from Karachi hub',
    bodyPreview: 'Order ORD-20260605-1002 has left the warehouse and is on the way to the Lahore route.',
    eventType: 'order.shipped',
    status: 'SENT',
    channel: 'EMAIL',
    createdAt: '2026-06-05T08:45:00.000Z',
  },
  {
    _id: 'notif-preview-002',
    subject: 'Low stock alert for RFID tags',
    bodyPreview: 'Warehouse WH-KHI-01 is below reorder point for SKU-TAG-515 and needs replenishment.',
    eventType: 'stock.low',
    status: 'SENT',
    channel: 'PUSH',
    createdAt: '2026-06-05T07:20:00.000Z',
  },
]

export const sampleVehicles = [
  {
    vehicleId: 'VEH-1001',
    ts: '2026-06-05T10:20:00.000Z',
    speed: 48,
    location: { coordinates: [67.0011, 24.8607] },
  },
  {
    vehicleId: 'VEH-1002',
    ts: '2026-06-05T10:18:00.000Z',
    speed: 0,
    location: { coordinates: [74.3587, 31.5204] },
  },
  {
    vehicleId: 'VEH-1003',
    ts: '2026-06-05T10:15:00.000Z',
    speed: 61,
    location: { coordinates: [73.0479, 33.6844] },
  },
]

export const sampleDriverAssignments = {
  '1': [
    {
      uuid: 'route-preview-001',
      order_id: 'ord-preview-002',
      status: 'IN_TRANSIT',
      origin_address: 'Karachi Fulfillment Center',
      dest_address: 'Lahore Distribution Point',
      scheduled_at: '2026-06-05T06:00:00.000Z',
    },
  ],
  '2': [
    {
      uuid: 'route-preview-002',
      order_id: 'ord-preview-001',
      status: 'ASSIGNED',
      origin_address: 'Lahore Warehouse',
      dest_address: 'Gujranwala Retail Hub',
      scheduled_at: '2026-06-05T11:00:00.000Z',
    },
  ],
} as Record<string, Array<Record<string, unknown>>>

export const sampleDriverLicenses = {
  '1': [
    {
      id: 101,
      license_number: 'LHR-DRV-001',
      license_type: 'HTV',
      issuing_country: 'PK',
      expiry_date: '2027-08-30',
      verified: true,
    },
  ],
  '2': [
    {
      id: 102,
      license_number: 'LHR-DRV-002',
      license_type: 'LTV',
      issuing_country: 'PK',
      expiry_date: '2026-12-18',
      verified: true,
    },
  ],
} as Record<string, Array<Record<string, unknown>>>

export const sampleInventoryOverview = {
  warehouses: 6,
  activeSkus: 1248,
  lowStockItems: 19,
  reservedUnits: 342,
  products: [
    { sku: 'SKU-BOX-100', name: 'Packaging Boxes', category: 'Packaging', warehouse: 'WH-KHI-01', available: 420, reorderPoint: 100 },
    { sku: 'SKU-TAG-515', name: 'RFID Asset Tags', category: 'Tracking', warehouse: 'WH-LHE-02', available: 48, reorderPoint: 75 },
    { sku: 'SKU-CLD-410', name: 'Cold Chain Container', category: 'Cold Storage', warehouse: 'WH-ISB-01', available: 16, reorderPoint: 10 },
  ],
}
