import { mnemonicToSeed, validateMnemonic, generateMnemonic as mnemonic, entropyToMnemonic } from "@scure/bip39";
import { wordlist } from "@scure/bip39/wordlists/english.js";
import { derivePath, type KeyData } from "./hd-keys.ts";

export function generateMnemonic(params?: {
  words?: string[];
  entropyBits?: number;
}): string {
  const targetList: string[] = params?.words || wordlist;
  return mnemonic(targetList, params?.entropyBits);
}

export function generateMnemonicFromBytes(params: {
  bytes: Uint8Array<ArrayBuffer>;
  words?: string[];
}): string {
  const targetList: string[] = params?.words || wordlist;
  return entropyToMnemonic(params.bytes, targetList);
}

export async function seedFromMnemonic(params: {
  mnemonic: string;
  passphrase?: string;
  words?: string[];
}): Promise<Uint8Array<ArrayBuffer>> {
  const targetList: string[] = params.words || wordlist;
  if (!validateMnemonic(params.mnemonic, targetList)) {
    throw new Error("Invalid Mnemonic Phrase");
  }
  return new Uint8Array(await mnemonicToSeed(params.mnemonic, params.passphrase));
}

export async function deriveAccount(params: {
  account: number;
  seed: Uint8Array<ArrayBuffer>;
}): Promise<Uint8Array<ArrayBuffer>> {
  const data: KeyData = await derivePath(
    `m/44'/148'/${params.account}'`,
    params.seed,
  );
  return new Uint8Array(data.key);
}
