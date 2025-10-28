/**
 * Test AES-CBC encryption/decryption so it matches CryptoJS
 * ---------------------------------------------------------
 *  npm i --save crypto-js
 *  npx ts-node aes_test.ts
 */

import CryptoJS from 'crypto-js';

// ── 1. Parameters handed over by the backend ───────────────
const SALT_VALUE          = 'Sklqg625*&dltr01r';
const PASS_PHRASE         = 'Et2347fdrloln95@#qi';
const INIT_VECTOR         = 'Jod0458jpkc34vb9';       // 16 bytes → 128-bit IV
const PASSWORD_ITERATIONS = 2;
const BLOCKSIZE_BYTES     = 32;                       // 32 bytes → 256-bit key
// ───────────────────────────────────────────────────────────

// ── 2. Derive exactly the same 256-bit key CryptoJS gets ───
const KEY = CryptoJS.PBKDF2(
  PASS_PHRASE,
  CryptoJS.enc.Utf8.parse(SALT_VALUE),
  {
    keySize: BLOCKSIZE_BYTES / 4,        // CryptoJS keySize is in 32-bit *words*
    iterations: PASSWORD_ITERATIONS,
    hasher: CryptoJS.algo.SHA1           // 👈 CryptoJS default
  }
);

const IV = CryptoJS.enc.Utf8.parse(INIT_VECTOR);

// ── 3. Helpers ─────────────────────────────────────────────
const encryptTs = (plaintext) => {
  const encrypted = CryptoJS.AES.encrypt(plaintext, KEY, { iv: IV, mode: CryptoJS.mode.CBC });
  return encrypted.toString();                       // Base64 (CryptoJS default)
};

const decryptTs = (cipherB64) => {
  const decrypted = CryptoJS.AES.decrypt(cipherB64, KEY, { iv: IV, mode: CryptoJS.mode.CBC });
  return decrypted.toString(CryptoJS.enc.Utf8);
};

// ── 4. Quick round-trip sanity check ───────────────────────
const sample = {email: "faithfuleromosele001+45@gmail.com", password:"ABCabc123!"};
// const sample = {
//     ComplainType:0,
//     TransactionNumber:"",
//     Type:0,
//     Subject:"0010_SUBJECT_POSTMAN",
//     Description:"I will add a new reason to love amaka"
//   }

  const plaintext = JSON.stringify(sample);          // same as your app

  // console.log(plaintext);

  const cipherB64   = encryptTs(plaintext);
  console.log('Encrypted ciphertext: ', cipherB64);
  // const backToPlain = decryptTs(cipherB64);
  const backToPlains = decryptTs("pn+qBjS5lcXnJtnrV7RoEqHZ7lk5O663SdRbtFcOC1DHHYxk78RhJ6ov+l2P4Yn8Vx2wHtthmCgCxouiX8VgRtVcSsh8cd7FdMYJP/Y8Pw8kemAwBcnbe9/01+OizFYG282qXs1QawmWPNLh8HRIa7cYWxkx+IVmppqqx423dm+ZzdMyO1qxXsmpMmg/dGJj");
  // const backToPlains = decryptTs("j6Z/BcBH1ivwtcr5ABLlvFH11DbI1J7r98braZrOLI2RqF5Cmv9XSMFgtR+XBtl7bIifK0ezvdTwEAbXHKod9HsnWVHPnZo0W95Yz7pdTLImLH0HcnxzyPN41ez2vEzfv2h5aWL9YEvQau4IeLLzc3sjNSnWZ24LqivjYeg61YKQQLIe47x/8M42MVCkfd7J");
  // const backToPlains = decryptTs("1xMNmyEnEF2TPPP6A3BWp68Las50KeFKTlUNc2EBXZCB4f2vtP9FubJd42FXPAiKTtH9PiQ9KWvHvyq5%2FvMvu%2B2xwA9WWC2T%2BStyd%2FIyU4Qbtm5oB1orx%2FPG8tSvVQKSd0NSpNGHaFHE2xNbe5JqF%2FlpWBn3PoiOcsI8C8UgifwezGrNIhJUXfK3jNzNpJ%2BCAvtHgKA3slxhRFcPTuuTcu1xnQSyVI%2F3JFMcFOhY7e%2FKOjZzIqzXwEGQUk%2FwxVaTk8%2FmnnuVu9eWKbFO5WLuphvdLsDt4LZ9V6TEyXnud25OdeYoLuo%2FGSLCYT6B3XILUZfzRjM7r9FrnK9M8agFWHc733FapVtYKq7x4kXn1uxtaLRWhvh73X31nEFtXJ9fK5s%2F%2B12LrN0%2FdS%2BU8nO7AXsecqKwJr9nPZggvRNcOY4p1P7TJJ6hctmNJBAXz%2B%2BtCzRvOOfvtd4JrB8pd4WwQG65IaBdOOBJ2tBRHqMWPAFl9Jd8bIqPraZlJ%2FhlFMOb");

  console.log('Decrypted ciphertext: ', backToPlains);

//   if (backToPlain !== plaintext) {
//     throw new Error('❌  Round-trip failed!');
//   }
//   console.log('\n✅  Encryption and decryption round-trip succeeded!');
