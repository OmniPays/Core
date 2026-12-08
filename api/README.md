# OmniPays Core Address API

Small Express service that serves published OmniPays Core contract addresses and token lists.

## Endpoints

| Endpoint | Description |
| --- | --- |
| `GET /` | Service status |
| `GET /api/health` | Health check |
| `GET /api/ready` | Readiness check (verifies required public JSON files) |
| `GET /api/version` | Service version and supported networks |
| `GET /api/tokens` | Published token list |
| `GET /api/random_tokens` | Published random token list (when present) |
| `GET /api/:network/:contractName` | Contract address lookup (`factory` or `router`) |

## Local run

```bash
cd api
npm install
npm start
```

The service listens on port `8010` by default.
