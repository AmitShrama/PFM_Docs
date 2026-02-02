# Troubleshooting

Common issues and quick fixes.

## Iframe is blank or blocked
**Likely causes**
- Embed domain not allow-listed
- CSP blocks `frame-ancestors` / `frame-src`
- Mixed content (http vs https)

**Fix**
- Allow-list your domain
- Update CSP to allow platform domain in `frame-src`

## Backend returns 400
**Likely causes**
- Missing `contactNumber` or malformed format
- Missing required identifiers

**Fix**
- Validate input (E.164 for phone)
- Ensure required fields are passed from UI

## 401/403 from platform
**Likely causes**
- Wrong API key
- Environment mismatch (TEST vs LIVE)

**Fix**
- Verify key and headers
- Use correct base URL for environment

## Embed URL expires
**Fix**
- Re-create a new session and re-render iframe
- Provide “Retry” button in UI