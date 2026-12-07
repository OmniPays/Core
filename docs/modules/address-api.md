# Address API

## Purpose

`api/server.js` serves published OmniPays Core deployment metadata as JSON for clients and tooling.

## Endpoints

- `GET /` — plain health response (`healthy`)
- `GET /api/health` — JSON health/status payload
- `GET /api/ready` — readiness check for required published JSON files
- `GET /api/tokens` — returns `public/tokens.json` (or `.soroban/tokens.json` locally)
- `GET /api/random_tokens` — returns `public/random_tokens.json`
- `GET /api/:network/:contractName` — returns `{ "address": "..." }` for a contract in `<network>.contracts.json`

## Validation and safety

- `network` is limited to `mainnet`, `testnet`, `standalone`, `futurenet`.
- `contractName` is limited to `factory` and `router`.
- JSON parse errors return `500` with a generic error payload.
- Responses are served with `Cache-Control: no-store`.

## Local run

```bash
yarn build
yarn start
```

The server listens on port `8010` by default.
