import DeploymentBridgeSigner from "@/evm/signer/DeploymentBridgeSigner";
import LocalP2pSigner from "@/evm/signer/LocalP2pSigner";
import { P2pRuntimeHostRoot } from "@/rpc/internal/roots/P2pRuntimeHostRoot";
import { withRuntimeRpc } from "@test/fixtures/RpcRouterFixture";
import { expect } from "chai";
import { ethers } from "ethers";
import assert from "node:assert/strict";

describe("signer EIP-7702 authorizations", () => {
    it("rejects both calls on the client p2p signer", async () => {
        await withRuntimeRpc(async (sdk) => {
            const signer: ethers.Signer = sdk.instance.p2pSigner;
            const request = { address: ethers.Wallet.createRandom().address };

            await assert.rejects(
                signer.populateAuthorization(request),
                /not supported by the p2p runtime client signer/
            );
            await assert.rejects(
                signer.authorize(request),
                /not supported by the p2p runtime client signer/
            );
        });
    });

    it("rejects both calls on the deployment bridge signer", async () => {
        await withRuntimeRpc(async (sdk) => {
            const signer: ethers.Signer = new DeploymentBridgeSigner(
                sdk.instance.host,
                await sdk.instance.p2pSigner.getAddress()
            );
            const request = { address: ethers.Wallet.createRandom().address };

            await assert.rejects(
                signer.populateAuthorization(request),
                /not supported by deployment bridge signer/
            );
            await assert.rejects(
                signer.authorize(request),
                /not supported by deployment bridge signer/
            );
        });
    });

    it("passes both calls from the local p2p signer to its wrapped signer", async () => {
        await withRuntimeRpc(async (sdk) => {
            const host = [...sdk.roots].find(
                (root): root is P2pRuntimeHostRoot =>
                    root instanceof P2pRuntimeHostRoot
            );
            if (!host) throw new Error("Expected actual inline SDK host");
            const wallet = ethers.Wallet.createRandom();
            const signer = new LocalP2pSigner(
                wallet,
                wallet.address,
                host.hostRpc.requireManager()
            );
            const request = {
                address: ethers.Wallet.createRandom().address,
                chainId: 31_337n,
                nonce: 3n
            };

            expect(await signer.populateAuthorization(request)).to.deep.equal(
                request
            );
            const authorization = await signer.authorize(request);
            expect(
                ethers.verifyAuthorization(request, authorization.signature)
            ).to.equal(wallet.address);
        });
    });
});
