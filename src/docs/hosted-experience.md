# Hosted Experience

Embed a complete PFM journey inside your app using a secure iframe/webview.

## What this is
Your backend creates a **PFM session**, your frontend renders the **embedUrl**, and the platform handles tokens/refresh internally.

## Integration at a glance
- **Backend (server-only)**: `POST /api/pfm/sessions`  
  - Sends auth + identifiers and receives `embedUrl`
- **Frontend (client)**: Renders
  ```html
  <iframe src="{embedUrl}" />
