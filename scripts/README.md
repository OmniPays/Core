# Core Scripts

This directory contains deployment, setup, and manual testing scripts for OmniPays Core.

## Common commands

Run from the repository root:

```bash
yarn deploy testnet
yarn setup testnet
yarn test testnet
```

## Safety

- Confirm the target network before running any script.
- Use funded test accounts for testnet/standalone flows.
- Never commit `.env` or secret keys.
