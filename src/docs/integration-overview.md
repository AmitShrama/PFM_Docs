# Integration Overview

This is the minimal production-grade integration for a client app.

## What you build

### Backend (server-only): `POST /api/pfm/session`
- Receives `userId`, `contactNumber` (and optional identifiers)
- Calls platform with **API key**
- Returns `embedUrl` (optionally a `sessionToken`)

### Frontend (client)
- Calls your backend endpoint
- Renders the iframe using `embedUrl`

## Why API key stays on backend
Never expose secrets in frontend. Keep API key server-side only.

## End-to-end flow
1. Your app → Backend `POST /api/pfm/session`
2. Backend → Platform `POST /api/platform/sessions`
3. Platform → Backend returns `embedUrl`
4. Backend → Frontend returns `embedUrl`
5. Frontend loads iframe