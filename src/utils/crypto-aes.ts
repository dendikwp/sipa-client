import CryptoJS from 'crypto-js';

/**
 * Encrypts a given text using AES and returns a Base64 URL-safe string.
 * @param text - The text to encrypt.
 * @returns A URL-safe encrypted string or `false` on error.
 */
export function encryptAes(text: any): any | false {
  try {
    const encrypted = CryptoJS.AES.encrypt(text, import.meta.env.VITE_SECRET_KEY_AES).toString();
    const base64UrlSafe = encrypted.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return base64UrlSafe;
  } catch (error) {
    console.error('Encryption error:', error);
    return false;
  }
}

/**
 * Decrypts a Base64 URL-safe encrypted string using AES.
 * @param text - The encrypted string to decrypt.
 * @returns The original text or `false` if decryption fails.
 */
export function decryptAes(text: any): any | false {
  try {
    const base64 = text.replace(/-/g, '+').replace(/_/g, '/');
    const bytes = CryptoJS.AES.decrypt(base64, import.meta.env.VITE_SECRET_KEY_AES);
    const originalText = bytes.toString(CryptoJS.enc.Utf8);
    if (!originalText) {
      return false;
    }
    return originalText;
  } catch (error) {
    console.error('Decryption error:', error);
    return false;
  }
}
