## Request–Response Model

This describes how requests and events appear during integration.

### Consent Initiation
API: POST /api/aa/consents/initiate

### Request Body
```json
{
  "purpose": "Personal Finance Management",
  "fromDate": "2024-01-01",
  "toDate": "2026-01-01",
  "fiTypes": ["DEPOSIT"],
  "frequency": "MONTHLY"
}

```
### Response
```json
{
  "consentId": "FIU-12345",
  "status": "PENDING",
  "message": "Consent initiated successfully"
}

```
#### Notes
- Consent remains in PENDING state until the user explicitly approves it.
- The consentId is used for all subsequent consent status tracking and data notifications.
---
### User Journey Initiation – New User
API: POST /api/journey/initiate
### Request Body
```json
{
  "phoneNumber": "9999999999",
  "templateTypes": ["PFM"]
}

```
### Response 
```json
{
  "trackingId": "TRK-001",
  "journeyType": "NEW",
  "consentStatus": "NONE",
  "consentApproved": false,
  "redirectionUrl": "http://localhost:4200/consent?trackingId=TRK-001",
  "meta": "<Base64-encoded payload>"
}

```

#### Notes 
- The user is classified as NEW.
- No active consent exists.
- The user is redirected to the consent approval screen.
- trackingId is used to correlate all journey-related actions.
---
### User Journey Initiation – Existing User
API: POST /api/journey/initiate

### Request Body
```json
{
  "phoneNumber": "9999999999",
  "templateTypes": ["PFM"]
}

```
### Response
```json
{
  "trackingId": "TRK-002",
  "journeyType": "EXISTING",
  "consentStatus": "ACTIVE",
  "consentApproved": true,
  "redirectionUrl": "http://localhost:4200/dashboard",
  "meta": "<Base64-encoded payload>"
}

```
#### Notes
- The user is identified as EXISTING.
- A valid consent is already ACTIVE.
- The user bypasses the consent flow.
- The user is redirected directly to the PFM dashboard
---
### Data Store Notification (FIU / Bank → PFM)
API: POST /api/data/notification

**Header:**
- `X-API-KEY`: FIU_TO_PFM_SECRET
- `X-Tenant-Id`: TENANT1
- `X-FIU-Id`: IGNOSIS
- `X-Tracking-Id`: TRK-002
- `Content-Type`: application/json

### Request Body
```json
{
  "accountProfiles": [
    {
      "linkedAccRef": "ACC123",
      "maskedAccountNumber": "XXXXXX1234",
      "accountType": "SAVINGS",
      "fiType": "DEPOSIT",
      "bankName": "Demo Bank",
      "fipId": "FIP001",
      "status": "ACTIVE",
      "summary": {
        "currentBalance": 25000,
        "currency": "INR",
        "balanceDateTime": "2026-01-27T10:00:00+05:30"
      }
    }
  ]
}
```
### Response
```json
{
  "requestId": "b9a7d3c5-6bd3-45ef-b349-654d5c41156f",
  "status": "ACCEPTED"
}
```
---

### Account Aggregator Data Notification
(Bank / AA → PFM)
API:POST /api/aa/data/notification
### Request Body
```json
{
  "consentId": "CONSENT-1d2b49da-eccd-48e9-847e-6656d0256dd1",
  "sessionId": "SESSION-001",
  "status": "DATA_READY",
  "encryptedData": "dummyEncryptedPayload"
}
```
### Response
```json
{
  "status": "ACK"
}
```
---
### Consent and Account Status Notification
API: POST /api/v1/consents/status/notify
### Request Body
```json
{
  "consentId": "CONSENT_005",
  "customerId": "CUST_125",
  "fipId": "SBI",
  "status": "REVOKED",
  "reason": "User revoked consent",
  "timestamp": "2026-01-22T10:30:00Z",
  "accounts": [
    {
      "maskedAcc": "XXXX1234",
      "accType": "SAVINGS"
    }
  ]
}
```
### Response
```json
{
  "code": "200",
  "message": "Saved"
}

```
---
