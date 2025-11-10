import { API } from './config';

export const redirecttoDashboard = async (credentials: any) => {
  try {
    const res = await API.post('v1/auth/dashboard-auth', credentials);
    return res.data;
  } catch (error) {
    console.error('Error fetching data', error);
    throw error;
  }
};

export const fetchListSuratMasukUser = async (tahun?: any) => {
  try {
    const res = await API.get(`v1/suratkeluar/list-peruser/${tahun}`);
    return res.data;
  } catch (error) {
    console.error('Gagal memuat', error);
    throw error;
  }
};

export const fetchListSuratUser = async (tahun?: any) => {
  try {
    const res = await API.get(`v1/suratkeluar/list-by-ttd/${tahun}`);
    return res.data;
  } catch (error) {
    console.error('Gagal memuat', error);
    throw error;
  }
};

export const getDetailSuratUser = async (id: any, user_id?: any) => {
  try {
    const isUserId = user_id ? `/${user_id}` : '';
    const res = await API.get(`v1/suratkeluar/preview/${id}/false/false${isUserId}`);
    return res.data;
  } catch (error) {
    console.error('Gagal memuat', error);
    throw error;
  }
};

export const signSuratKeluar = async (id: any) => {
  try {
    const res = await API.get(`v1/suratkeluar/sign-document/${id}`);
    return res.data;
  } catch (error) {
    console.error('Gagal signing', error);
    throw error;
  }
};
