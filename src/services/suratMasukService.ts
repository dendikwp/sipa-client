import { API } from './config';

export const fetchKodeSuratMasuk = async () => {
  try {
    const res = await API.get('v1/suratmasuk/kodesurat');
    return res.data;
  } catch (error) {
    console.error('Gagal mengambil kode surat masuk', error);
    throw error;
  }
};

export const viewSuratMasuk = async (params: { kategori_surat?: string; tahun_surat?: string }) => {
  const { kategori_surat, tahun_surat } = params;

  try {
    const url =
      kategori_surat || tahun_surat
        ? `v1/suratmasuk/${kategori_surat || ''}/${tahun_surat || ''}`
        : `v1/suratmasuk`;
    const res = await API.get(url);
    return res.data;
  } catch (error) {
    console.error('Gagal menampilkan', error);
    throw error;
  }
};

export const createSuratMasuk = async (payload: any) => {
  try {
    const res = await API.postForm(`v1/suratmasuk`, payload);
    return res.data;
  } catch (error) {
    console.error('gagal disimpan', error);
    throw error;
  }
};

export const editSuratMasuk = async (id: string, payload: any) => {
  try {
    const res = await API.putForm(`v1/suratmasuk`, payload);
    return res.data;
  } catch (error) {
    console.error('gagal diedit', error);
    throw error;
  }
};

export const deleteSuratMasuk = async (id: string) => {
  try {
    const payload = { id_suratmasuk: id };
    const res = await API.delete(`v1/suratmasuk`, { data: payload });
    return res.data;
  } catch (error) {
    console.error('gagal dihapus', error);
    throw error;
  }
};
