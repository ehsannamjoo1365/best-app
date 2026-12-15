# AIVerse Wallet — Project Boundary

**Status:** UI prototype only; not a production wallet.
**Repository:** `ehsannamjoo1365/aiverse-wallet`
**Control rule:** Keep this project separate from general project automation and Telegram infrastructure.

## Verified current scope

The AIVerse Wallet repository README describes the current product as a browser-based UI prototype, not a real wallet. Its watch-only address book stores public addresses, labels, and optional tags/memos in the current browser's local storage. Current address checks are basic format checks only; the app does not verify checksums or retrieve on-chain balances.

The current prototype does not:
- generate, store, or manage private keys or seed phrases;
- sign, send, or receive transactions;
- connect to blockchain networks or fetch live balances;
- provide encrypted or cross-device synchronized address-book storage.

## Automation boundary

- Do not combine AIVerse Wallet with Telegram Hub, Telegram Mini App, bot automation, trading automation, or general project deployment workflows.
- Do not create scheduled financial actions, trades, transfers, signing, or custody workflows for this project.
- Any future wallet-specific scheduled check must be read-only and limited to explicitly implemented features, such as repository CI or a public status endpoint.
- Never request, read, print, commit, or store private keys, seed phrases, recovery phrases, wallet passwords, or exchange credentials in GitHub or chat.
- Public wallet addresses may be treated as public references, but should not be copied into operational logs unless needed.
- Do not describe the project as a functioning wallet, live portfolio tracker, or blockchain-connected product until those capabilities are implemented and independently tested.

## Release gate

Before enabling any blockchain connection or transaction capability:
1. Define a threat model and key-management architecture.
2. Implement and independently test network-specific checksum/address validation.
3. Design secure key generation, backup/recovery, signing, fee calculation, and transaction preview if those features are in scope.
4. Obtain an independent security review before real funds are used.
5. Keep all private key material client-side or in a properly audited secure signing architecture; never collect seed phrases in a general-purpose server.

## Reporting

Reports must distinguish:
- repository/CI health;
- static-site deployment status;
- watch-only address-book behavior;
- actual blockchain connectivity (currently not implemented);
- transaction capabilities (currently not implemented).

A successful build or GitHub Pages deployment is not evidence that wallet functionality or security has been validated.
