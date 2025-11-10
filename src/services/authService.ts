import { API } from './config';

export const login = async (credentials: any) => {
  try {
    const res = await API.post('v1/auth/login', credentials);
    return res.data;
  } catch (error) {
    console.error('Error fetching protected data', error);
    throw error;
  }
};

export const switchAccess = async (level_id_encrypted: any) => {
  try {
    const res = await API.post('v1/auth/refresh-access', level_id_encrypted);
    return res.data;
  } catch (error) {
    console.error('Error fetching protected data', error);
    throw error;
  }
};
