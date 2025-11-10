import { useState } from 'react';
import { DikiAlert } from 'src/components/alert-snackbar';
import { createQR, deleteQR, editQR, qrCheck, viewQR } from 'src/services/pengaturanQRService';
import { JwtPayload } from 'jwt-decode';

const useQRCode = () => {
  const [listQRCode, setListQRCode] = useState(null);
  const [metadataQRCode, setMetadataQRCode] = useState<JwtPayload | null>(null);
  const [preloading, setPreloading] = useState(true);
  const [loading, setLoading] = useState(false);

  const showAlert = DikiAlert();

  const viewQRsurat = async () => {
    setPreloading(true);
    try {
      const response = await viewQR();
      setListQRCode(response);
    } catch (error) {
      console.error(error);
      throw error;
    } finally {
      setPreloading(false);
    }
  };

  const createQRsurat = async (payload: any) => {
    setLoading(true);
    try {
      await createQR({
        ...payload,
      });
      await viewQRsurat();
      showAlert({
        duration: 3000,
        message: 'Berhasil disimpan',
        severity: 'success',
        vertical: 'top',
        horizontal: 'center',
      });
    } catch (error) {
      console.error(error);
      showAlert({
        duration: 3000,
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

  const editQRsurat = async (id: string, payload: any) => {
    setLoading(true);
    try {
      await editQR(id, payload);
      showAlert({
        duration: 3000,
        message: 'Berhasil mengubah data',
        severity: 'success',
        vertical: 'top',
        horizontal: 'center',
      });
    } catch (error) {
      console.error(error);
      showAlert({
        duration: 3000,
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

  const deleteQRsurat = async (id: string) => {
    try {
      const response = await deleteQR(id);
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

  const viewQRCheck = async (id_surat: any, rektor_id: any) => {
    setPreloading(true);
    try {
      const response = await qrCheck(id_surat, rektor_id);
      setMetadataQRCode(response);
    } catch (error) {
      console.error(error);
      throw error;
    } finally {
      setPreloading(false);
    }
  };

  return {
    createQRsurat,
    deleteQRsurat,
    editQRsurat,
    viewQRsurat,
    viewQRCheck,
    listQRCode,
    loading,
    preloading,
    metadataQRCode,
  };
};

export default useQRCode;
