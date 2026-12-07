# Security Policy

## Reporting

Report security issues privately to the OmniPays maintainers.

## Contract and operations safety

- Never commit secret keys or `.env` files.
- Verify network and funded accounts before running deploy or manual scripts.
- Router integration is the supported entry point for swaps/liquidity; pair methods assume pre-transferred funds.
- Factory/router initialization is first-caller-wins; verify deployed instances before use.
- Review audit material in `audits/` alongside current code before production use.
