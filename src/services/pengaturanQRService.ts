import { jwtDecode, JwtPayload } from 'jwt-decode';
import { API } from './config';

export const createQR = async (payload: any) => {
  try {
    const res = await API.postForm(`v1/qr`, payload);
    return res.data;
  } catch (error) {
    console.error('gagal disimpan', error);
    throw error;
  }
};

export const viewQR = async () => {
  try {
    const res = await API.get(`v1/qr`);
    return res.data;
  } catch (error) {
    console.error('gagal menampilkan', error);
    throw error;
  }
};

export const editQR = async (id: string, payload: any) => {
  try {
    const res = await API.putForm(`v1/qr/${id}`, payload);
    return res.data;
  } catch (error) {
    console.error('gagal diedit', error);
    throw error;
  }
};

export const deleteQR = async (id: string) => {
  try {
    const res = await API.delete(`v1/qr/${id}`);
    return res.data;
  } catch (error) {
    console.error('gagal dihapus', error);
    throw error;
  }
};

export const qrCheck = async (id_surat: any, rektor_id: any) => {
  try {
    const res = await API.get(`v1/qr/check/${id_surat}/${rektor_id}`);
    const decoded = jwtDecode<JwtPayload>(res.data.signature);
    return decoded;
  } catch (error) {
    console.error('gagal dimuatkan', error);
    throw error;
  }
};
