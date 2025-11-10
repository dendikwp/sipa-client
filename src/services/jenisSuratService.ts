import { API } from './config';

export const viewJenis = async () => {
  try {
    const res = await API.get(`v1/setting/jenis`);
    return res.data;
  } catch (error) {
    console.error('gagal menampilkan', error);
    throw error;
  }
};

export const createJenis = async (payload: any) => {
  try {
    const res = await API.post(`v1/setting/jenis`, payload);
    return res.data;
  } catch (error) {
    console.error('gagal disimpan', error);
    throw error;
  }
};

export const editJenis = async (id: string, payload: any) => {
  try {
    const res = await API.put(`v1/setting/jenis/${id}`, payload);
    return res.data;
  } catch (error) {
    console.error('gagal diedit', error);
    throw error;
  }
};
