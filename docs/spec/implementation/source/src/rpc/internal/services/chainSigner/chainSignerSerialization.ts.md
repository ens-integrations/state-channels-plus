# chainSignerSerialization.ts

> **Source:** [src/rpc/internal/services/chainSigner/chainSignerSerialization.ts](../../../../../../../../../src/rpc/internal/services/chainSigner/chainSignerSerialization.ts)

## Requirements

- [`REQ-RUNTIME-1-RSM6MZ` (Transfer-safe boundary)](../../../../../../../specification/runtime/execution.md#req-runtime-1-rsm6mz)
- [`REQ-ID-3-KR0BE3` (Confined signing authority)](../../../../../../../specification/protocol-model/identity.md#req-id-3-kr0be3)

## UNIT-TEST-CHAIN-SIGNER-SERIALIZATION-1-8J502N

Blob wrapper version and authorization list of a request

- Setup: Serialize a request that needs no provider: a blob request with a wrapper version, or a request with an EIP-7702 authorization list
- Oracle: The wrapper version is the same after deserialization; the authorization list rejects with the documented error and is never dropped silently

- [x] `UNIT-TEST-CHAIN-SIGNER-SERIALIZATION-1-8J502N.P1` — `blobWrapperVersion: 1` on a type 3 request survives the round trip
- [x] `UNIT-TEST-CHAIN-SIGNER-SERIALIZATION-1-8J502N.P2` — an `authorizationList` rejects with "EIP-7702 authorizations cannot cross the runtime port"
