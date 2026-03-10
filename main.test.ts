import { describe, test } from "@std/testing/bdd";
import { assertEquals } from "@std/assert";
import { deriveAccount, seedFromMnemonic, generateMnemonicFromBytes } from "./main.ts";
import { encodeHex } from "@std/encoding";
import { Keypair } from "@stellar/stellar-sdk";

/**
 * This test will check all cases in https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0005.md#test-cases
 * Note: We only test the first two accounts, we assume the others are correct if the first two were correct.
 */
describe("SEP-0005 Test Cases", (): void => {
  test("Test 1", async (): Promise<void> => {
    const mnemonic: string = "illness spike retreat truth genius clock brain pass fit cave bargain toe";
    const seed: Uint8Array<ArrayBuffer> = await seedFromMnemonic({ mnemonic });

    const expectedSeed: string =
      "e4a5a632e70943ae7f07659df1332160937fad82587216a4c64315a0fb39497ee4a01f76ddab4cba68147977f3a147b6ad584c41808e8238a07f6cc4b582f186";
    assertEquals(encodeHex(seed), expectedSeed);

    assertEquals(
      // The Stellar object is expecting a Buffer, but with this library we are trying to avoid Node dependencies
      // deno-lint-ignore no-explicit-any
      Keypair.fromRawEd25519Seed(await deriveAccount({ seed, account: 0 }) as any)
        .secret(),
      "SBGWSG6BTNCKCOB3DIFBGCVMUPQFYPA2G4O34RMTB343OYPXU5DJDVMN",
    );

    assertEquals(
      // The Stellar object is expecting a Buffer, but with this library we are trying to avoid Node dependencies
      // deno-lint-ignore no-explicit-any
      Keypair.fromRawEd25519Seed(await deriveAccount({ seed, account: 1 }) as any)
        .secret(),
      "SCEPFFWGAG5P2VX5DHIYK3XEMZYLTYWIPWYEKXFHSK25RVMIUNJ7CTIS",
    );
  });

  test("Test 2", async (): Promise<void> => {
    const mnemonic: string =
      "resource asthma orphan phone ice canvas fire useful arch jewel impose vague theory cushion top";
    const seed: Uint8Array<ArrayBuffer> = await seedFromMnemonic({ mnemonic });

    const expectedSeed: string =
      "7b36d4e725b48695c3ffd2b4b317d5552cb157c1a26c46d36a05317f0d3053eb8b3b6496ba39ebd9312d10e3f9937b47a6790541e7c577da027a564862e92811";
    assertEquals(encodeHex(seed), expectedSeed);

    assertEquals(
      // The Stellar object is expecting a Buffer, but with this library we are trying to avoid Node dependencies
      // deno-lint-ignore no-explicit-any
      Keypair.fromRawEd25519Seed(await deriveAccount({ seed, account: 0 }) as any)
        .secret(),
      "SAKS7I2PNDBE5SJSUSU2XLJ7K5XJ3V3K4UDFAHMSBQYPOKE247VHAGDB",
    );

    assertEquals(
      // The Stellar object is expecting a Buffer, but with this library we are trying to avoid Node dependencies
      // deno-lint-ignore no-explicit-any
      Keypair.fromRawEd25519Seed(await deriveAccount({ seed, account: 1 }) as any)
        .secret(),
      "SAZ2H5GLAVWCUWNPQMB6I3OHRI63T2ACUUAWSH7NAGYYPXGIOPLPW3Q4",
    );
  });

  test("Test 3", async (): Promise<void> => {
    const mnemonic: string =
      "bench hurt jump file august wise shallow faculty impulse spring exact slush thunder author capable act festival slice deposit sauce coconut afford frown better";
    const seed: Uint8Array<ArrayBuffer> = await seedFromMnemonic({ mnemonic });

    const expectedSeed: string =
      "937ae91f6ab6f12461d9936dfc1375ea5312d097f3f1eb6fed6a82fbe38c85824da8704389831482db0433e5f6c6c9700ff1946aa75ad8cc2654d6e40f567866";
    assertEquals(encodeHex(seed), expectedSeed);

    assertEquals(
      // The Stellar object is expecting a Buffer, but with this library we are trying to avoid Node dependencies
      // deno-lint-ignore no-explicit-any
      Keypair.fromRawEd25519Seed(await deriveAccount({ seed, account: 0 }) as any)
        .secret(),
      "SAEWIVK3VLNEJ3WEJRZXQGDAS5NVG2BYSYDFRSH4GKVTS5RXNVED5AX7",
    );

    assertEquals(
      // The Stellar object is expecting a Buffer, but with this library we are trying to avoid Node dependencies
      // deno-lint-ignore no-explicit-any
      Keypair.fromRawEd25519Seed(await deriveAccount({ seed, account: 1 }) as any)
        .secret(),
      "SBKSABCPDWXDFSZISAVJ5XKVIEWV4M5O3KBRRLSPY3COQI7ZP423FYB4",
    );
  });

  test("Test 4", async (): Promise<void> => {
    const mnemonic: string =
      "cable spray genius state float twenty onion head street palace net private method loan turn phrase state blanket interest dry amazing dress blast tube";
    const passphrase: string = "p4ssphr4se";
    const seed: Uint8Array<ArrayBuffer> = await seedFromMnemonic({ mnemonic, passphrase });

    const expectedSeed: string =
      "d425d39998fb42ce4cf31425f0eaec2f0a68f47655ea030d6d26e70200d8ff8bd4326b4bdf562ea8640a1501ae93ccd0fd7992116da5dfa24900e570a742a489";
    assertEquals(encodeHex(seed), expectedSeed);

    assertEquals(
      // The Stellar object is expecting a Buffer, but with this library we are trying to avoid Node dependencies
      // deno-lint-ignore no-explicit-any
      Keypair.fromRawEd25519Seed(await deriveAccount({ seed, account: 0 }) as any)
        .secret(),
      "SAFWTGXVS7ELMNCXELFWCFZOPMHUZ5LXNBGUVRCY3FHLFPXK4QPXYP2X",
    );

    assertEquals(
      // The Stellar object is expecting a Buffer, but with this library we are trying to avoid Node dependencies
      // deno-lint-ignore no-explicit-any
      Keypair.fromRawEd25519Seed(await deriveAccount({ seed, account: 1 }) as any)
        .secret(),
      "SBQPDFUGLMWJYEYXFRM5TQX3AX2BR47WKI4FDS7EJQUSEUUVY72MZPJF",
    );
  });

  test("Test 5", async (): Promise<void> => {
    const mnemonic: string =
      "abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about";
    const seed: Uint8Array<ArrayBuffer> = await seedFromMnemonic({ mnemonic });

    const expectedSeed: string =
      "5eb00bbddcf069084889a8ab9155568165f5c453ccb85e70811aaed6f6da5fc19a5ac40b389cd370d086206dec8aa6c43daea6690f20ad3d8d48b2d2ce9e38e4";
    assertEquals(encodeHex(seed), expectedSeed);

    assertEquals(
      // The Stellar object is expecting a Buffer, but with this library we are trying to avoid Node dependencies
      // deno-lint-ignore no-explicit-any
      Keypair.fromRawEd25519Seed(await deriveAccount({ seed, account: 0 }) as any)
        .secret(),
      "SBUV3MRWKNS6AYKZ6E6MOUVF2OYMON3MIUASWL3JLY5E3ISDJFELYBRZ",
    );

    assertEquals(
      // The Stellar object is expecting a Buffer, but with this library we are trying to avoid Node dependencies
      // deno-lint-ignore no-explicit-any
      Keypair.fromRawEd25519Seed(await deriveAccount({ seed, account: 1 }) as any)
        .secret(),
      "SCHDCVCWGAKGIMTORV6K5DYYV3BY4WG3RA4M6MCBGJLHUCWU2MC6DL66",
    );
  });
});

describe("Mnemonic related tests", (): void => {
  test("Test generateMnemonicFromBits", () => {
    const bits: Uint8Array<ArrayBuffer> = new Uint8Array(32).fill(0);
    const mnemonic: string = generateMnemonicFromBytes({ bytes: bits });
    assertEquals(
      "abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon art",
      mnemonic
    );
  });
})
