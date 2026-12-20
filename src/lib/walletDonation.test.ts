import { describe, expect, it } from "vitest";
import type { DonationNetwork } from "@/config/site";
import { sendWalletDonation, type Eip1193Provider } from "./walletDonation";

const NETWORK: DonationNetwork = {
  id: "test",
  label: "Test",
  chainId: "0x89",
  chainName: "Test chain",
  rpcUrls: ["https://rpc.example"],
  nativeCurrency: { name: "Coin", symbol: "COIN", decimals: 18 },
  blockExplorerUrls: ["https://explorer.example"],
};
const OTHER_CHAIN = "0x1";
const REQUEST = { network: NETWORK, to: "0xreceiver", wei: 1000n };
const REJECTED = { code: 4001 };
const UNKNOWN_CHAIN = { code: 4902 };

/** Scripted wallet: logs each request with the chain it was on at the time. */
function stubWallet(options: {
  chain?: string;
  onSwitch?: (wallet: { chain: string }, attempt: number) => void;
  onAdd?: (wallet: { chain: string }) => void;
  onAccounts?: () => void;
  onSend?: () => void;
}) {
  const wallet = { chain: options.chain ?? OTHER_CHAIN };
  const log: Array<{ method: string; chain: string }> = [];
  let switches = 0;
  const provider: Eip1193Provider = {
    request: async ({ method }) => {
      log.push({ method, chain: wallet.chain });
      switch (method) {
        case "eth_requestAccounts":
          options.onAccounts?.();
          return ["0xdonor"];
        case "eth_chainId":
          return wallet.chain;
        case "wallet_switchEthereumChain":
          switches += 1;
          if (options.onSwitch) options.onSwitch(wallet, switches);
          else wallet.chain = NETWORK.chainId;
          return null;
        case "wallet_addEthereumChain":
          options.onAdd?.(wallet);
          return null;
        case "eth_sendTransaction":
          options.onSend?.();
          return "0xhash";
        default:
          throw new Error(`unexpected ${method}`);
      }
    },
  };
  const sent = () => log.filter((entry) => entry.method === "eth_sendTransaction");
  return { provider, log, sent };
}

const fail = (error: object) => () => {
  throw error;
};

describe("sendWalletDonation", () => {
  it("asks for accounts first and sends on the chosen chain", async () => {
    const wallet = stubWallet({});
    expect(await sendWalletDonation(wallet.provider, REQUEST)).toBe("sent");
    expect(wallet.log[0]?.method).toBe("eth_requestAccounts");
    expect(wallet.sent()).toEqual([{ method: "eth_sendTransaction", chain: NETWORK.chainId }]);
  });

  it("skips the switch when the wallet is already on the chain", async () => {
    const wallet = stubWallet({ chain: "0x0089" });
    expect(await sendWalletDonation(wallet.provider, REQUEST)).toBe("sent");
    expect(wallet.log.map((entry) => entry.method)).not.toContain("wallet_switchEthereumChain");
  });

  it("reports a refused connection and requests nothing else", async () => {
    const wallet = stubWallet({ onAccounts: fail(REJECTED) });
    expect(await sendWalletDonation(wallet.provider, REQUEST)).toBe("cancelled");
    expect(wallet.log).toHaveLength(1);
  });

  it("reports a refused network change without proposing a transaction", async () => {
    const wallet = stubWallet({ onSwitch: fail(REJECTED) });
    expect(await sendWalletDonation(wallet.provider, REQUEST)).toBe("switchCancelled");
    expect(wallet.sent()).toHaveLength(0);
  });

  it("never sends when the switch resolves but the wallet stays where it was", async () => {
    const wallet = stubWallet({ onSwitch: () => undefined });
    expect(await sendWalletDonation(wallet.provider, REQUEST)).toBe("wrongNetwork");
    expect(wallet.sent()).toHaveLength(0);
  });

  it("adds an unknown chain, then switches when the wallet only added it", async () => {
    const wallet = stubWallet({
      onSwitch: (state, attempt) => {
        if (attempt === 1) throw UNKNOWN_CHAIN;
        state.chain = NETWORK.chainId;
      },
    });
    expect(await sendWalletDonation(wallet.provider, REQUEST)).toBe("sent");
    expect(wallet.log.map((entry) => entry.method)).toContain("wallet_addEthereumChain");
    expect(wallet.sent()[0]?.chain).toBe(NETWORK.chainId);
  });

  it("reads the code MetaMask Mobile nests in data.originalError", async () => {
    const wallet = stubWallet({
      onSwitch: (state, attempt) => {
        if (attempt === 1) throw { code: -32603, data: { originalError: UNKNOWN_CHAIN } };
        state.chain = NETWORK.chainId;
      },
    });
    expect(await sendWalletDonation(wallet.provider, REQUEST)).toBe("sent");
  });

  it("gives up when the chain was added but the wallet did not move", async () => {
    const wallet = stubWallet({
      onSwitch: (_state, attempt) => {
        if (attempt === 1) throw UNKNOWN_CHAIN;
      },
    });
    expect(await sendWalletDonation(wallet.provider, REQUEST)).toBe("wrongNetwork");
    expect(wallet.sent()).toHaveLength(0);
  });

  it("reports a chain the wallet could not add", async () => {
    const wallet = stubWallet({ onSwitch: fail(UNKNOWN_CHAIN), onAdd: fail({ code: -32000 }) });
    expect(await sendWalletDonation(wallet.provider, REQUEST)).toBe("networkAddFailed");
  });

  it("tells a refused transaction from a failed one", async () => {
    expect(
      await sendWalletDonation(stubWallet({ onSend: fail(REJECTED) }).provider, REQUEST),
    ).toBe("cancelled");
    expect(
      await sendWalletDonation(stubWallet({ onSend: fail({ code: -32000 }) }).provider, REQUEST),
    ).toBe("failed");
  });

  it("says the wallet is busy when a request is already open in it", async () => {
    const pending = { code: -32002 };
    const atConnect = stubWallet({ onAccounts: fail(pending) });
    expect(await sendWalletDonation(atConnect.provider, REQUEST)).toBe("walletBusy");
    expect(atConnect.sent()).toHaveLength(0);
    expect(
      await sendWalletDonation(stubWallet({ onSend: fail(pending) }).provider, REQUEST),
    ).toBe("walletBusy");
  });
});
