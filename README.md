# Zalo Open API Wrapper (NestJS)

Internal REST APIs that wrap Zalo Mini App Partner Open API through `zmp-openapi-nodejs`.

## Features

- Create a mini app
- List mini apps
- Get mini app details
- Deploy a mini app version
- Create a payment channel for a mini app

## Setup

1. Install dependencies:

```bash
npm install
```

2. Configure environment:

```bash
copy .env.example .env
```

3. Run in development:

```bash
npm run start:dev
```

4. Build and run:

```bash
npm run build
npm start
```

## Swagger

- URL: `http://localhost:3000/docs`

## Endpoints

- `POST /mini-apps`
- `GET /mini-apps?offset=0&limit=10`
- `GET /mini-apps/:miniAppId`
- `POST /mini-apps/:miniAppId/deploy` (multipart/form-data, field `file`)
- `POST /mini-apps/:miniAppId/payment-channels`

## Notes

- Partner API requires allowlisted server IP and valid Partner credentials.
- This wrapper does validation and returns Zalo response payload with consistent error mapping.
