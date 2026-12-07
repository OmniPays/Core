# Contributing to OmniPays Core

## Local setup

1. Install Rust 1.85, Node.js/Yarn, Docker, and the Stellar CLI.
2. Copy `.env.example` to `.env` and fill required values.
3. Build contracts with `cd contracts && make build`.
4. Build TS tooling with `yarn build`.

## Checks

- Contracts: `cd contracts && make fmt && make test`
- TypeScript: `yarn build`

## Guidelines

- Keep contract interface changes documented under `docs/modules/`.
- Do not commit secrets or `.soroban/` artifacts.
- Treat deployment scripts as real-transaction operations; never run against mainnet by accident.
- Update `public/` only when intentionally publishing deployed addresses.
