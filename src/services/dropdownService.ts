import { API } from './config';

export const dropdownTahun = async () => {
  try {
    const res = await API.get(`v1/suratmasuk/tahun`);
    return res.data;
  } catch (error) {
    console.error('gagal menampilkan', error);
    throw error;
  }
};

export const dropdownTujuan = async () => {
  try {
    const res = await API.get(`v1/suratmasuk/struktural`);
    return res.data;
  } catch (error) {
    console.error('gagal menampilkan', error);
    throw error;
  }
};

export const dropdownJenisSurat = async () => {
  try {
    const res = await API.get(`v1/suratkeluar/jenissurat`);
    return res.data;
  } catch (error) {
    console.error('gagal menampilkan', error);
    throw error;
  }
};

export const dropdownPenerimaSuratInternal = async () => {
  try {
    const res = await API.get(`v1/suratkeluar/datapegawai`);
    return res.data;
  } catch (error) {
    console.error('gagal menampilkan', error);
    throw error;
  }
};
