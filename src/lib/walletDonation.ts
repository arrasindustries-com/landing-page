/**
 * Wallet side of a donation: the sequence of EIP-1193 requests that connects
 * the wallet, moves it to the chosen network and proposes the transfer. The
 * provider is passed in, so the flow can be run against a stub.
 */
import {
  isSameChain,
  toAddChainParams,
  toHexValue,
  type DonationNetwork,
} from "@/lib/donations";

/** Minimal EIP-1193 provider, as injected by browser wallets. */
export interface Eip1193Provider {
  request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
}

/** How a donation attempt ended; the form maps each value to a message. */
export type WalletDonationOutcome =
  /** The wallet accepted the transaction. */
  | "sent"
  /** The donor refused the connection or the transaction. */
  | "cancelled"
  /** The donor refused the network change. */
  | "switchCancelled"
  /** The wallet could not add the network. */
  | "networkAddFailed"
  /** The wallet already has a request waiting for an answer. */
  | "walletBusy"
  /** The wallet is still on another network; nothing was requested. */
  | "wrongNetwork"
  /** Any other error. */
  | "failed";

/** What a donation needs: who receives it, on which network and how much. */
export interface WalletDonationRequest {
  network: DonationNetwork;
  /** Receiving address. */
  to: string;
  /** Amount in wei, greater than zero. */
  wei: bigint;
}

/** EIP-1193: the user rejected the request. */
const USER_REJECTED = 4001;
/** EIP-1474: a request of the same kind is already pending in the wallet. */
const REQUEST_PENDING = -32002;
/** EIP-3326: the wallet does not know the requested chain. */
const UNKNOWN_CHAIN = 4902;

/**
 * Error code of a wallet rejection. MetaMask Mobile nests the real code in
 * data.originalError, so that one is preferred when present.
 */
function errorCode(error: unknown): number | undefined {
  if (typeof error !== "object" || error === null) return undefined;
  const { code, data } = error as { code?: unknown; data?: { originalError?: { code?: unknown } } };
  const nested = data?.originalError?.code;
  if (typeof nested === "number") return nested;
  return typeof code === "number" ? code : undefined;
}

async function isOnNetwork(provider: Eip1193Provider, network: DonationNetwork): Promise<boolean> {
  const active = await provider.request({ method: "eth_chainId" });
  return typeof active === "string" && isSameChain(active, network.chainId);
}

async function requestSwitch(provider: Eip1193Provider, network: DonationNetwork): Promise<void> {
  await provider.request({
    method: "wallet_switchEthereumChain",
    params: [{ chainId: network.chainId }],
  });
}

/**
 * Asks the wallet to move to the network, adding it first when the wallet
 * does not know it. Resolving is not proof of the change: EIP-3085 lets a
 * wallet add a chain without switching, so the caller checks the chain again.
 */
async function requestNetwork(
  provider: Eip1193Provider,
  network: DonationNetwork,
): Promise<"requested" | "switchCancelled" | "networkAddFailed" | "wrongNetwork"> {
  try {
    await requestSwitch(provider, network);
    return "requested";
  } catch (error) {
    const code = errorCode(error);
    if (code === USER_REJECTED) return "switchCancelled";
    if (code !== UNKNOWN_CHAIN) return "wrongNetwork";
  }

  try {
    await provider.request({
      method: "wallet_addEthereumChain",
      params: [toAddChainParams(network)],
    });
  } catch (error) {
    return errorCode(error) === USER_REJECTED ? "switchCancelled" : "networkAddFailed";
  }
  if (await isOnNetwork(provider, network)) return "requested";

  try {
    await requestSwitch(provider, network);
    return "requested";
  } catch (error) {
    return errorCode(error) === USER_REJECTED ? "switchCancelled" : "wrongNetwork";
  }
}

/**
 * Runs a donation through the wallet: accounts first, then the network, then
 * the transaction. The transaction is requested only after the wallet itself
 * reports the chosen chain, so an amount typed for one coin is never
 * proposed on another network.
 */
export async function sendWalletDonation(
  provider: Eip1193Provider,
  { network, to, wei }: WalletDonationRequest,
): Promise<WalletDonationOutcome> {
  try {
    const accounts = await provider.request({ method: "eth_requestAccounts" });
    const from: unknown = Array.isArray(accounts) ? accounts[0] : undefined;
    if (typeof from !== "string" || !from) return "failed";

    if (!(await isOnNetwork(provider, network))) {
      const result = await requestNetwork(provider, network);
      if (result !== "requested") return result;
      if (!(await isOnNetwork(provider, network))) return "wrongNetwork";
    }

    await provider.request({
      method: "eth_sendTransaction",
      params: [{ from, to, value: toHexValue(wei) }],
    });
    return "sent";
  } catch (error) {
    const code = errorCode(error);
    if (code === USER_REJECTED) return "cancelled";
    return code === REQUEST_PENDING ? "walletBusy" : "failed";
  }
}
