# FAQ

## Do I need to build PFM UI myself?
No. The journey runs inside an iframe/webview. You only build the trigger and container UI.

## Why use an iframe?
- Security isolation for sensitive flows
- Consistent UX across tenants
- Faster updates without redeploying your app

## Does the user leave my app?
No. The journey runs inside your app via iframe/webview.

## Can I customize the entry point/button?
Yes. You control when you create a session and when to render the iframe.

## Do I need to manage access/refresh tokens in frontend?
No. Keep secrets server-side. The hosted experience manages internal refresh (implementation dependent).
