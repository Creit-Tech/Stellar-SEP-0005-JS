import { crypto } from '@std/crypto'

export interface KeyData {
  key: Uint8Array;
  chainCode: Uint8Array;
}

async function hmacSha512(
  key: Uint8Array<ArrayBuffer>,
  data: Uint8Array<ArrayBuffer>,
): Promise<Uint8Array<ArrayBuffer>> {
  const cryptoKey: CryptoKey = await crypto.subtle.importKey(
    "raw",
    key,
    { name: "HMAC", hash: "SHA-512" },
    false,
    ["sign"],
  );
  const sig: ArrayBuffer = await crypto.subtle.sign("HMAC", cryptoKey, data);
  return new Uint8Array(sig);
}

const ED25519_CURVE: string = "ed25519 seed";
const HARDENED_OFFSET = 0x80000000;

async function getMasterKeyFromSeed(seedHex: Uint8Array<ArrayBuffer>): Promise<KeyData> {
  const key: Uint8Array<ArrayBuffer> = new TextEncoder().encode(ED25519_CURVE);
  const I: Uint8Array<ArrayBuffer> = await hmacSha512(key, seedHex);
  const IL: Uint8Array<ArrayBuffer> = I.slice(0, 32);
  const IR: Uint8Array<ArrayBuffer> = I.slice(32);
  return { key: IL, chainCode: IR };
}

async function CKDPriv(
  { key, chainCode }: KeyData,
  index: number,
): Promise<KeyData> {
  const idx: Uint8Array<ArrayBuffer> = new Uint8Array(4);
  new DataView(idx.buffer).setUint32(0, index, false);

  const data: Uint8Array<ArrayBuffer> = new Uint8Array(1 + key.length + idx.length);
  data.set([0], 0);
  data.set(key, 1);
  data.set(idx, 1 + key.length);

  const I: Uint8Array<ArrayBuffer> = await hmacSha512(new Uint8Array(chainCode), data);
  const IL: Uint8Array<ArrayBuffer> = I.slice(0, 32);
  const IR: Uint8Array<ArrayBuffer> = I.slice(32);
  return { key: IL, chainCode: IR };
}

function isValidPath(path: string): boolean {
  const pathRegex: RegExp = new RegExp("^m(\\/[0-9]+')+$");
  if (!pathRegex.test(path)) return false;
  return !path
    .split("/")
    .slice(1)
    .map((v: string): string => v.replace("'", ""))
    .map((n: string): number => parseInt(n, 10))
    .some(isNaN);
}

export async function derivePath(
  path: string,
  seedHex: Uint8Array<ArrayBuffer>,
): Promise<KeyData> {
  if (!isValidPath(path)) throw new Error("Invalid derivation path");

  let { key, chainCode } = await getMasterKeyFromSeed(seedHex);

  const segments = path
    .split("/")
    .slice(1)
    .map((v: string): number => parseInt(v.replace("'", ""), 10) + HARDENED_OFFSET);

  for (const seg of segments) {
    ({ key, chainCode } = await CKDPriv({ key, chainCode }, seg));
  }

  return { key, chainCode };
}
