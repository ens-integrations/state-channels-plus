# DeploymentBridgeSigner.ts

> **Source:** [src/evm/signer/DeploymentBridgeSigner.ts](../../../../../../../src/evm/signer/DeploymentBridgeSigner.ts)

## Requirements

- [`REQ-ID-3-KR0BE3` (Confined signing authority)](../../../../../specification/protocol-model/identity.md#req-id-3-kr0be3)

## UNIT-TEST-DEPLOYMENT-BRIDGE-SIGNER-1-6D0YP5

EIP-7702 calls are refused

- Setup: A deployment bridge signer over the host connection of an inline SDK runtime, called with an authorization request for a random address
- Oracle: `populateAuthorization` and `authorize` both reject with the unsupported-operation error of the bridge signer

- [x] `UNIT-TEST-DEPLOYMENT-BRIDGE-SIGNER-1-6D0YP5.P1` — both calls reject with "not supported by deployment bridge signer"
