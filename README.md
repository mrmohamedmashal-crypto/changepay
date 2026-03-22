# ChangePay

ChangePay is a scalable micro-payments system for instant transfers of very small amounts (0.25 - 20 EGP).
This repository contains a mobile app (Expo React Native), backend API (NestJS), admin dashboard (React),
and local infrastructure (PostgreSQL, Redis, RabbitMQ) with Docker.

## Project Structure

- `E:\1234567890\apps\api` NestJS backend API
- `E:\1234567890\apps\mobile` Expo React Native mobile app
- `E:\1234567890\apps\admin` React admin dashboard
- `E:\1234567890\infra\db\migrations` SQL migrations
- `E:\1234567890\docker-compose.yml` Local services

## Local Development

1. Copy environment variables
   - `E:\1234567890\.env.example` -> `E:\1234567890\.env`

2. Start local services
```bash
docker compose up -d
```

3. Run database migrations
```bash
cd E:\1234567890\apps\api
npm install
npm run db:migrate
```

4. Start the API
```bash
cd E:\1234567890\apps\api
npm run start:dev
```

5. Start the admin dashboard
```bash
cd E:\1234567890\apps\admin
npm install
npm run dev
```

6. Start the mobile app
```bash
cd E:\1234567890\apps\mobile
npm install
npm run start
```

## Core Rules

- Min transfer: 0.25 EGP (25 piastres)
- Max transfer: 20 EGP (2000 piastres)
- Fee: configurable between 0.05 - 0.20 EGP (5 - 20 piastres)

## API Examples

### Sign up and OTP
```bash
POST /auth/signup
{
  "phoneNumber": "+201000000001"
}
```
Response
```json
{
  "otpRequestId": "otp_8b6a2c",
  "devOtp": "493028",
  "expiresInSeconds": 300
}
```

```bash
POST /auth/verify-otp
{
  "phoneNumber": "+201000000001",
  "otpRequestId": "otp_8b6a2c",
  "code": "493028"
}
```
Response
```json
{
  "accessToken": "jwt...",
  "user": {
    "id": "usr_1e4b9c",
    "phoneNumber": "+201000000001"
  }
}
```

### Send money
```bash
POST /transactions/send
{
  "amountPiasters": 150,
  "recipientPhoneNumber": "+201000000002"
}
```
Response
```json
{
  "transactionId": "txn_4b9c21",
  "status": "COMPLETED",
  "feePiasters": 10,
  "balancePiasters": 9850
}
```

### Request money
```bash
POST /transactions/request
{
  "amountPiasters": 75,
  "fromPhoneNumber": "+201000000003"
}
```
Response
```json
{
  "transactionId": "txn_2a1d9f",
  "status": "REQUESTED"
}
```

### Wallet balance
```bash
GET /wallets/me
```
Response
```json
{
  "walletId": "wlt_abc123",
  "balancePiasters": 10000,
  "currency": "EGP"
}
```

## Architecture Notes

- Wallet updates are atomic using database transactions and row-level locks.
- Redis provides rate limiting and caching for hot reads.
- RabbitMQ enables asynchronous fraud checks and event fan-out.
- Schema and migrations are in `E:\1234567890\infra\db\migrations`.

