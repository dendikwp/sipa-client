import CryptoJS from 'crypto-js';

export const encodeGetParams = (params: Record<string, string | number | boolean>): string =>
  Object.entries(params)
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
    .join('&');

export function encryptURIParams(plaintext: string): string {
  const ciphertext = CryptoJS.AES.encrypt(
    plaintext,
    import.meta.env.VITE_SECRET_KEY_AES
  ).toString();

  const base64Ciphertext = CryptoJS.enc.Base64.stringify(CryptoJS.enc.Utf8.parse(ciphertext));

  return base64Ciphertext;
}

export function decryptURIParams(ciphertext: any): string {
  const bytes = CryptoJS.enc.Base64.parse(ciphertext);
  const originalCiphertext = CryptoJS.enc.Utf8.stringify(bytes);

  const decryptedBytes = CryptoJS.AES.decrypt(
    originalCiphertext,
    import.meta.env.VITE_SECRET_KEY_AES
  );
  const plaintext = decryptedBytes.toString(CryptoJS.enc.Utf8);

  return plaintext;
}
