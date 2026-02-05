# Integration Overview

This document provides a high-level overview of how to integrate the PFM (Personal Finance Management) experience into your application.

## Quick Start

### Backend : `POST /api/journey/initiate`

**Request:**
```json
{
  "phoneNumber": "+91XXXXXXXXXX",
  "templateTypes": ["KYC", "LOAN_APPLICATION"],
  "borrowerId": "CUST_12345"
}
```

**Response:**
```json
{
  "redirectUrl": "https://platform.example.com/journey?token=xyz123",
  "sessionToken": "sess_abc123xyz",
  "expiresIn": 3600
}
```

---

## Architecture

```
User 
  ↓ 
Frontend
  ↓
Your Backend
  ↓
PFM Platform
  ↓
iframe (redirectUrl)
```

### What You Build

**Backend:**
- Receive `phoneNumber`, `templateTypes`, identifiers
- Call PFM platform with API key
- Return `redirectUrl` to frontend

**Frontend:**
- Call your backend endpoint
- Render `<iframe src={redirectUrl}>`
- Handle completion/exit events

---

## Key Responsibilities

| Component | Does | Doesn't Do |
|-----------|------|-----------|
| **Backend** | Authenticate with platform, create session, return URL | Expose API keys |
| **Frontend** | Render iframe, trigger session creation | Call platform APIs, store secrets |

---

## Security

- ✅ API keys server-side only
- ✅ iframe domain whitelisting
- ✅ Session lifecycle managed by platform
- ✅ No sensitive data on frontend

---

## Environment Support

Environment|Purpose 
|--------|---------|
| TEST | Sandbox testing |
| LIVE | Production |