# Backend

Create a server route that returns an embed URL for the hosted PFM journey.

## Endpoint you expose
`POST /api/pfm/session`

## Request body
```json
{
  "userId": "string",
  "contactNumber": "+91XXXXXXXXXX",
  "pan": "ABCDE1234F"
}
