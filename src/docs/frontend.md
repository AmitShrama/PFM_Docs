# Frontend

Request the embed URL from your backend and render the hosted PFM journey in an iframe.

## Minimal UI
1. Collect required fields (contactNumber, optional pan)
2. Call backend `POST /api/pfm/session`
3. Render iframe

## Example (pseudo)
```ts
const res = await fetch("/api/pfm/session", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ userId, contactNumber, pan })
});
const { embedUrl } = await res.json();