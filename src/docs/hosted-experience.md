# Hosted Experience

Embed a complete PFM journey inside your app using a secure iframe/webview.

## What this is
Your backend creates a **PFM session**, your frontend renders the **embedUrl**, and the platform handles tokens/refresh internally.

## Integration at a glance
- **Backend (server-only)**: `POST /api/journey/initiate`  
  - Sends auth + identifiers and receives `baseUrl`.
- **Frontend (client)**: `calls your backend and renders `
  - <iframe src="{baseUrl}" />
