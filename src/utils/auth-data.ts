import { jwtDecode, JwtPayload } from 'jwt-decode';
import { decryptAes } from './crypto-aes';

type UserProps = {
  uid: string;
  user_id: string;
  jabatan: string;
  user_name: string;
  app_access: {
    level: string;
    level_id: string;
    level_id_encrypted: string;
  };
};

export function userData(): UserProps | undefined {
  let accessToken;

  if (sessionStorage.getItem('_typeApp') === 'dashboard-staff') {
    accessToken = sessionStorage.getItem('_refreshToken');
  } else {
    accessToken = localStorage.getItem('_refreshToken');
  }

  if (!accessToken) {
    console.warn('Access token not found in localStorage.');
    return undefined;
  }

  const decryptedAccessToken = decryptAes(accessToken);

  if (!decryptedAccessToken) {
    console.warn('Failed to decrypt the access token.');
    return undefined;
  }

  try {
    const decoded = jwtDecode<JwtPayload & { sub?: UserProps }>(decryptedAccessToken);

    if (!decoded.sub) {
      console.warn('Decoded token is missing or has invalid sub field.');
      return undefined;
    }

    return decoded.sub;
  } catch (error) {
    console.error('Error decoding access token:', error);
    return undefined;
  }
}
