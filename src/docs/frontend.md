# Frontend(TypeScript)

Request the embed URL and render the hosted journey in an iframe.

## Create a client component that requests the embed URL and renders the iframe.
`POST /api/App.tsx`
```json
import './App.css'
import { useState, useEffect, useRef } from 'react'
import { myAxios } from './helpers'
import { AxiosError } from 'axios'

function App() {

  const [iframeUrl, setIframeUrl] = useState<string | null>(null);
  const [metaData, setMetaData] = useState<any>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // 🔔 Listen for JOURNEY_LOADED event
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data);

        if (data.eventCode === "JOURNEY_LOADED") {
          console.log("Journey Loaded, sending meta...");

          iframeRef.current?.contentWindow?.postMessage(
            JSON.stringify({ meta: metaData }),
            "*"
          );
        }
      } catch {}
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [metaData]);

  // 🚀 Initiate FIU Journey
  const handleInitiate = async (): Promise<void> => {
    try {
      const payload = { phoneNumber: "1234567890" };

      const response = await myAxios.post("/pfm/initiate", payload);

      console.log("FIU Response:", response.data);

      setMetaData(response.data.meta);
      setIframeUrl(response.data.redirectUrl);

    } catch (error) {
      const err = error as AxiosError;
      console.error("Error:", err);
      alert("API Failed");
    }
  };

  return (
    <div className="App">
      <h1>PFM Frontend</h1>

      {!iframeUrl && (
        <button onClick={handleInitiate}>
          Initiate PFM Journey
        </button>
      )}

      {iframeUrl && (
        <iframe
          ref={iframeRef}
          src={iframeUrl}
          title="PFM Journey"
          style={{
            width: "100%",
            height: "100vh",
            border: "none"
          }}
        />
      )}
    </div>
  )
}

export default App
```
When the iframe fails to load
If the iframe is blank or blocked, verify your embed domain is allow-listed in embed_domains and that your CSP allows frame-ancestors for the platform domain.

