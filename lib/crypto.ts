import CryptoJS from 'crypto-js';
import { encode, decode } from 'base64-arraybuffer';

const PBKDF2_ITERATIONS_PIN = 100000;
const PBKDF2_ITERATIONS_BACKUP = 200000;
const SALT_BYTES = 16;
const KEY_LENGTH_BYTES = 32; // 256-bit
const IV_BYTES = 12;

// --- PIN Hashing ---

export function generateSalt(length = SALT_BYTES): string {
  const salt = CryptoJS.lib.WordArray.random(length);
  return CryptoJS.enc.Base64.stringify(salt);
}

export function hashPin(pin: string, salt: string): string {
  const key = CryptoJS.PBKDF2(pin, CryptoJS.enc.Base64.parse(salt), {
    keySize: KEY_LENGTH_BYTES / 4, // keySize is in 32-bit words
    iterations: PBKDF2_ITERATIONS_PIN,
    hasher: CryptoJS.algo.SHA256,
  });
  return CryptoJS.enc.Base64.stringify(key);
}

// --- Backup Encryption/Decryption ---

export type EncryptedBackup = {
  version: number;
  phone: string;
  salt: string; // base64
  iv: string; // base64
  ciphertext: string; // base64
  meta: {
    createdAt: string;
    records: number;
  };
};

export async function encryptBackup(
  jsonData: object,
  passphrase: string,
  phone: string
): Promise<string> {
  const salt = CryptoJS.lib.WordArray.random(SALT_BYTES);
  const iv = CryptoJS.lib.WordArray.random(IV_BYTES);

  const key = CryptoJS.PBKDF2(passphrase, salt, {
    keySize: KEY_LENGTH_BYTES / 4,
    iterations: PBKDF2_ITERATIONS_BACKUP,
    hasher: CryptoJS.algo.SHA256,
  });

  const jsonString = JSON.stringify(jsonData);
  const encrypted = CryptoJS.AES.encrypt(jsonString, key, {
    iv: iv,
    mode: CryptoJS.mode.GCM,
    padding: CryptoJS.pad.NoPadding,
  });

  const backupObject: EncryptedBackup = {
    version: 1,
    phone: phone,
    salt: CryptoJS.enc.Base64.stringify(salt),
    iv: CryptoJS.enc.Base64.stringify(iv),
    ciphertext: CryptoJS.enc.Base64.stringify(encrypted.ciphertext),
    meta: {
      createdAt: new Date().toISOString(),
      records: Object.values(jsonData).reduce((acc, val) => acc + (Array.isArray(val) ? val.length : 0), 0),
    },
  };

  return JSON.stringify(backupObject, null, 2);
}

export async function decryptBackup(
  encryptedBackup: EncryptedBackup,
  passphrase: string
): Promise<object> {
  const salt = CryptoJS.enc.Base64.parse(encryptedBackup.salt);
  const iv = CryptoJS.enc.Base64.parse(encryptedBackup.iv);
  const ciphertext = CryptoJS.enc.Base64.parse(encryptedBackup.ciphertext);

  const key = CryptoJS.PBKDF2(passphrase, salt, {
    keySize: KEY_LENGTH_BYTES / 4,
    iterations: PBKDF2_ITERATIONS_BACKUP,
    hasher: CryptoJS.algo.SHA256,
  });

  const decrypted = CryptoJS.AES.decrypt({ ciphertext: ciphertext } as any, key, {
    iv: iv,
    mode: CryptoJS.mode.GCM,
    padding: CryptoJS.pad.NoPadding,
  });

  const decryptedString = CryptoJS.enc.Utf8.stringify(decrypted);
  if (!decryptedString) {
    throw new Error('Decryption failed. Invalid passphrase?');
  }

  return JSON.parse(decryptedString);
}
