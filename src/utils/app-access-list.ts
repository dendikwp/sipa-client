import { decryptAes } from "./crypto-aes";

export function listAppAccess(): any {
  const appAccess = localStorage.getItem('_appAccess');

  if (!appAccess) {
    console.warn("Access token not found in localStorage.");
    return undefined;
  }

  const decrypt_list_app_access = decryptAes(appAccess);

  if (!decrypt_list_app_access) {
    console.warn("Failed to decrypt the access token.");
    return [];
  }

  return JSON.parse(decrypt_list_app_access);
}
