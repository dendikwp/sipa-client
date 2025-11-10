import { useCallback, useState } from 'react';
import {
  createSuratMasuk,
  editSuratMasuk,
  deleteSuratMasuk,
  viewSuratMasuk,
  fetchKodeSuratMasuk,
} from 'src/services/suratMasukService';
import { DikiAlert } from 'src/components/alert-snackbar';

const useTerimaSurat = () => {
  const [listTerimaSurat, setListTerimaSurat] = useState(null);
  const [listKodeSuratMasuk, setListKodeSuratMasuk] = useState(null);
  const [preloading, setPreloading] = useState(true);
  const [loading, setLoading] = useState(false);

  const showAlert = DikiAlert();

  const viewKodeSuratMasuk = useCallback(async () => {
    setPreloading(true);
    try {
      const response = await fetchKodeSuratMasuk();
      setListKodeSuratMasuk(response);
    } catch (error) {
      console.error(error);
      throw error;
    } finally {
      setPreloading(false);
    }
  }, []);

  // View Surat Masuk
  const viewTerimaSurat = async (filters = {}) => {
    setPreloading(true);
    try {
      const response = await viewSuratMasuk(filters);
      setListTerimaSurat(response);
    } catch (error) {
      console.error(error);
      showAlert({
        duration: 5000,
        message: 'Gagal menampilkan data',
        severity: 'warning',
        vertical: 'bottom',
        horizontal: 'center',
      });
    } finally {
      setPreloading(false);
    }
  };

  // Create Surat Masuk
  const createTerimaSurat = async (payload: any) => {
    setLoading(true);
    try {
      await createSuratMasuk(payload);
      showAlert({
        duration: 5000,
        message: 'Berhasil disimpan',
        severity: 'success',
        vertical: 'top',
        horizontal: 'center',
      });
    } catch (error) {
      console.error(error);
      showAlert({
        duration: 5000,
        message: 'Gagal disimpan',
        severity: 'error',
        vertical: 'top',
        horizontal: 'center',
      });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Edit Surat Masuk
  const editTerimaSurat = async (id: string, payload: any) => {
    setLoading(true);
    try {
      const response = await editSuratMasuk(id, payload);
      showAlert({
        duration: 5000,
        message: 'Berhasil mengubah data',
        severity: 'success',
        vertical: 'top',
        horizontal: 'center',
      });
      return response.payload;
    } catch (error) {
      console.error(error);
      showAlert({
        duration: 5000,
        message: 'Gagal mengubah data',
        severity: 'error',
        vertical: 'top',
        horizontal: 'center',
      });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Delete Surat Masuk
  const deleteTerimaSurat = async (id: string) => {
    try {
      const response = await deleteSuratMasuk(id);
      showAlert({
        duration: 5000,
        message: 'Berhasil dihapus',
        severity: 'success',
        vertical: 'top',
        horizontal: 'center',
      });
      return response.payload;
    } catch (error) {
      console.error(error);
      showAlert({
        duration: 5000,
        message: 'Gagal dihapus',
        severity: 'error',
        vertical: 'top',
        horizontal: 'center',
      });
      throw error;
    }
  };

  return {
    createTerimaSurat,
    deleteTerimaSurat,
    editTerimaSurat,
    viewTerimaSurat,
    viewKodeSuratMasuk,
    listTerimaSurat,
    listKodeSuratMasuk,
    preloading,
    loading,
  };
};

export default useTerimaSurat;
