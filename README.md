# Frontend

This repository contains the SmartLogix web client. It is a Vue 3 single-page application that talks only to the API Gateway and presents dashboards, orders, inventory, drivers, tracking, notifications, and analytics views.

## Current implementation

- Framework: Vue 3 with TypeScript
- Build tool: Vite
- State management: Pinia
- Routing: Vue Router
- HTTP client: Axios with request/response interceptors
- UI/data libraries:
  - Leaflet for map and geospatial UI
  - Chart.js and `vue-chartjs` for KPIs and charts
  - `pinia-plugin-persistedstate` is installed, though auth currently uses manual session storage behavior

## What is implemented in code

- `src/api/client.ts` centralizes API access to the gateway under `/v1`.
- Axios interceptors attach bearer tokens and attempt refresh on `401`.
- `src/router/index.ts` protects private routes and restores session state before navigation.
- Pinia stores exist for auth, orders, drivers, analytics, and UI state.
- Views are organized around the platform domains:
  - dashboard
  - orders
  - inventory
  - drivers
  - tracking
  - notifications
  - analytics
  - settings

## Important current-state note

The blueprint mentions WebSocket/MQTT live updates, browser push, and broader Azure-hosted auth flows. The current frontend already reflects those product surfaces in layout and state design, but the runtime code mainly consumes REST endpoints from the API Gateway today.

## Role in SmartLogix

This app complements the platform by:

- unifying all microservice capabilities behind one operator-facing UI
- consuming the API Gateway instead of calling backend services directly
- presenting inventory, order, fleet, and analytics data in one workflow
- acting as the user-visible layer that validates the value of the microservice design

## Main routes

- `/login`
- `/callback`
- `/dashboard`
- `/orders`
- `/orders/:id`
- `/inventory`
- `/drivers`
- `/drivers/:id`
- `/tracking`
- `/notifications`
- `/analytics`
- `/settings`

## Runtime dependencies

- API Gateway must be reachable at `VITE_API_URL`.
- The frontend does not directly connect to PostgreSQL, MySQL, MongoDB, Redis, RabbitMQ, or MQTT.

## Related architecture references

- [SmartLogix_Microservices_Blueprint.md](../documents/SmartLogix_Microservices_Blueprint.md)
- [SmartLogix_Database_Schema.md](../documents/SmartLogix_Database_Schema.md)
