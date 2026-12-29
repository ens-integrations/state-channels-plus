# SignerAuthorization.test.ts

Test file: [test/evm/SignerAuthorization.test.ts](../../../../../../test/evm/SignerAuthorization.test.ts)

## Overview

Verifies the two EIP-7702 calls of the ethers `Signer` interface, `populateAuthorization` and
`authorize`, against a real inline SDK runtime. The client p2p signer and the deployment bridge
signer hold no key and reject both. The local p2p signer hands both to the signer it wraps: the
authorization it returns recovers to the wrapped wallet's address.

## Tests

- `rejects both calls on the client p2p signer`: UNIT-TEST-CLIENT-P2P-SIGNER-2-51AZZA.P1
- `rejects both calls on the deployment bridge signer`: UNIT-TEST-DEPLOYMENT-BRIDGE-SIGNER-1-6D0YP5.P1
- `passes both calls from the local p2p signer to its wrapped signer`: UNIT-TEST-LOCAL-P2P-SIGNER-4-4T8NR7.P1
