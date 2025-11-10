import { API } from './config';

export const viewSuratKeluar = async (params: {
  kategori_surat?: string;
  tahun_surat?: string;
  status_surat?: string;
  jenis_surat?: string;
}) => {
  const { kategori_surat, tahun_surat, status_surat, jenis_surat } = params;

  try {
    const url =
      kategori_surat || tahun_surat || status_surat || jenis_surat
        ? `v1/suratkeluar/${kategori_surat || ''}/${status_surat || ''}/${jenis_surat || ''}/${tahun_surat || ''}`
        : `v1/suratkeluar/All`;
    const res = await API.get(url);
    return res.data;
  } catch (error) {
    console.error('Gagal menampilkan', error);
    throw error;
  }
};

export const getNomorSuratKeluar = async (kd_jenis_surat?: any, rektor_id?: any) => {
  try {
    const res = await API.get(
      `v1/suratkeluar/nomorsuratkeluar?kode_surat=${kd_jenis_surat}&kode_jabatan=${rektor_id}`
    );
    return res.data;
  } catch (error) {
    console.error('Gagal menampilkan', error);
    throw error;
  }
};

export const checkSuratEmergency = async (payload: {
  bulan?: any;
  tahun?: any;
  kode_surat?: any;
  kode_jabatan?: any;
}) => {
  const { bulan, tahun, kode_surat, kode_jabatan } = payload;
  try {
    const res = await API.get(
      `v1/suratemergency/nomorsurat?bulan=${bulan}&tahun=${tahun}&kode_surat=${kode_surat}&kode_jabatan=${kode_jabatan}`
    );
    return res.data;
  } catch (error) {
    console.error('Gagal menampilkan', error);
    throw error;
  }
};

export const getDetailSuratKeluar = async (id?: any, user_id?: any) => {
  try {
    const userIdParams = user_id ? `&user_id=${user_id}` : '';
    const res = await API.get(`v1/suratkeluar/detail?id=${id}${userIdParams}`);
    return res.data;
  } catch (error) {
    console.error('Gagal menampilkan', error);
    throw error;
  }
};

export const saveSuratKeluar = async (payload: any, type: any) => {
  try {
    let res: any = [];
    if (type === 'add') {
      res = await API.post(`v1/suratkeluar/add`, payload);
    } else if (type === 'edit') {
      res = await API.put(`v1/suratkeluar/update`, payload);
    }
    return res.data;
  } catch (error) {
    console.error('Gagal menampilkan', error);
    throw error;
  }
};

export const deleteSuratKeluar = async (id: string) => {
  try {
    const payload = { id_suratkeluar: id };
    const res = await API.delete(`v1/suratkeluar/delete`, { data: payload });
    return res.data;
  } catch (error) {
    console.error('gagal dihapus', error);
    throw error;
  }
};

export const getPreviewSuratKeluar = async (id: string, isGenerateSum?: any) => {
  try {
    const res = await API.get(
      `v1/suratkeluar/preview/${id}${isGenerateSum ? `/true` : '/false'}/true`
    );
    return res.data;
  } catch (error) {
    console.error('gagal memuat', error);
    throw error;
  }
};
