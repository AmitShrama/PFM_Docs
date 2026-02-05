# Backend(Spring Boot)

Create a server route that returns an baseUrl URL for the hosted PFM journey.

## Create a server route in your app, for example:
`POST /api/journey/initiate`

### Node.js

```javascript
import express from "express";

const app = express();
app.use(express.json());

app.post("/api/journey/initiate", async (req, res) => {
  const { phoneNumber } = req.body;

  const resp = await fetch(process.env.PLATFORM_BASE_URL + "/pfm/initiate", {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + process.env.PLATFORM_API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ phoneNumber }),
  });

  const data = await resp.json();
  return res.json({
    redirectUrl: data.redirectUrl,
    meta: data.meta,
  });
});

app.listen(3000);
```

### Python

```python
import os, requests
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class Req(BaseModel):
    phoneNumber: str

@app.post("/api/journey/initiate")
def initiate(payload: Req):
    resp = requests.post(
        os.environ["PLATFORM_BASE_URL"] + "/pfm/initiate",
        headers={
            "Authorization": "Bearer " + os.environ["PLATFORM_API_KEY"],
            "Content-Type": "application/json",
        },
        json={"phoneNumber": payload.phoneNumber},
        timeout=15,
    )
    data = resp.json()
    return {"redirectUrl": data["redirectUrl"], "meta": data.get("meta")}
```

### Java (Spring Boot)

```java
@RestController
public class PfmController {

  @PostMapping("/api/journey/initiate")
  public Map<String, Object> initiate(@RequestBody Map<String, Object> body) {

    String phoneNumber = (String) body.get("phoneNumber");

    HttpHeaders headers = new HttpHeaders();
    headers.setContentType(MediaType.APPLICATION_JSON);
    headers.set("Authorization", "Bearer " + System.getenv("PLATFORM_API_KEY"));

    Map<String, Object> payload = new HashMap<>();
    payload.put("phoneNumber", phoneNumber);

    RestTemplate rt = new RestTemplate();
    ResponseEntity<Map> resp = rt.exchange(
      System.getenv("PLATFORM_BASE_URL") + "/pfm/initiate",
      HttpMethod.POST,
      new HttpEntity<>(payload, headers),
      Map.class
    );

    Map data = resp.getBody();
    return Map.of(
      "redirectUrl", data.get("redirectUrl"),
      "meta", data.get("meta")
    );
  }
}
```

### Keep the API key on the server
Never expose PLATFORM_API_KEY to the browser. The frontend should only receive the baseUrl.

### Environment variables

    PLATFORM_BASE_URL="---------------" 
    PLATFORM_API_KEY="X-API-KEY" # keep on server only
