import { useState } from 'react';
import {
  checkSuratEmergency,
  getDetailSuratKeluar,
  getNomorSuratKeluar,
  saveSuratKeluar,
  viewSuratKeluar,
  deleteSuratKeluar,
  getPreviewSuratKeluar,
} from 'src/services/suratKeluarService';
import { DikiAlert } from 'src/components/alert-snackbar';
// eslint-disable-next-line
import { validateSuratKeluarForm } from 'src/sections/surat-keluar/utils';
import { useNavigate } from 'react-router-dom';
import { encryptURIParams } from 'src/utils/encode-url-params';
import { mapToFormSK } from 'src/decorators/surat-keluar-map';
import { jsonStringConverter } from 'src/utils/json-string-converter';
import { base64toBlob } from 'src/utils/blob-converter';

const useSuratKeluar = () => {
  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const [nomor_surat, setNomorSurat] = useState(null);
  const [listSuratKeluar, setListSuratKeluar] = useState(null);
  const [preloading, setPreloading] = useState(true);
  const [loadingEmergencyCheck, setLoadingEmergencyCheck] = useState(false);
  const [detail_sk, setDetailSK] = useState<any | {}>({});
  const [pdfFile, setPdfFile] = useState<any>(null);
  const [pdfPreload, setPdfPreload] = useState<boolean>(false);

  const showAlert = DikiAlert();
  const navigate = useNavigate();

  const generateNomorSuratKeluar = async (kd_jenis_surat?: any, rektor_id?: any) => {
    if (!kd_jenis_surat || !rektor_id) {
      return;
    }
    try {
      const response = await getNomorSuratKeluar(kd_jenis_surat, rektor_id);
      setNomorSurat(response.no_suratkeluar);
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  const checkEmergency = async (payload: {
    tanggal?: any;
    bulan?: any;
    tahun?: any;
    kode_surat?: any;
    kode_jabatan?: any;
    id_rektor?: any;
    id_jenis?: any;
  }) => {
    setLoadingEmergencyCheck(true);
    try {
      const response = await checkSuratEmergency(payload);
      const newParams = {
        tanggal: `${payload.tahun}-${payload.bulan}-${payload.tanggal}`,
        kode_surat: payload.id_jenis,
        kode_jabatan: payload.id_rektor,
        no_suratemergency: response.nomor_surat,
      };
      if (!response.status_emergency) {
        showAlert({
          duration: 5000,
          message: 'Surat emergency tidak tersedia!',
          severity: 'info',
          vertical: 'top',
          horizontal: 'center',
        });
        return;
      }
      navigate(`/surat-keluar/form?emergency=${encryptURIParams(JSON.stringify(newParams))}`);
    } catch (error) {
      console.error(error);
      showAlert({
        duration: 5000,
        message: 'Coba lagi nanti, ada masalah!',
        severity: 'warning',
        vertical: 'top',
        horizontal: 'center',
      });
      throw error;
    } finally {
      setLoadingEmergencyCheck(false);
    }
  };

  const submitSuratKeluar = async (payload: any, type: any, isGenerateSum?: boolean) => {
    if (!validateSuratKeluarForm(payload)) {
      showAlert({
        duration: 5000,
        message: 'Pastikan form pengambilan nomor surat sudah terisi semua, sebelum menyimpan!',
        severity: 'info',
        vertical: 'top',
        horizontal: 'center',
      });
      return 'not valid';
    }
    setLoadingSubmit(true);
    try {
      const decorateForm: Record<string, any> = mapToFormSK(payload);

      const form_data: any = new FormData();

      /* eslint-disable */
      for (const key in decorateForm) {
        const value = decorateForm[key];
        if (key === 'tujuan_surat') {
          form_data.append(key, JSON.stringify(value));
        } else if (key === 'qr_code') {
          form_data.append(key, jsonStringConverter(value));
        } else if (value instanceof File) {
          form_data.append(key, value);
        } else {
          form_data.append(key, String(value));
        }
      }

      const res = await saveSuratKeluar(form_data, type);
      showAlert({
        duration: 5000,
        message: 'Berhasil menyimpan data',
        severity: 'success',
        vertical: 'top',
        horizontal: 'center',
      });
      if (type === 'add') {
        navigate(`/surat-keluar/form/${res?.id_suratkeluar}`, { replace: true });
      }
      if (type === 'edit') {
        try {
          await getPreview(decorateForm.id_suratkeluar, isGenerateSum);
        } catch (error) {
          console.error('Error in get preview', error);
        }

        try {
          await getDetailSK(decorateForm.id_suratkeluar);
        } catch (error) {
          console.error('Error in get detail surat keluar', error);
        }
      }
      return 'valid';
    } catch (error) {
      console.error(error);
      showAlert({
        duration: 5000,
        message: 'Gagal menyimpan data',
        severity: 'warning',
        vertical: 'top',
        horizontal: 'center',
      });
      throw error;
    } finally {
      setLoadingSubmit(false);
    }
  };

  const viewKeluarSurat = async (filters?: {
    kategori_surat: string;
    status_surat: string;
    jenis_surat: string;
    tahun_surat: string;
  }) => {
    setPreloading(true);
    try {
      const response = await viewSuratKeluar(filters || {});
      setListSuratKeluar(response);
    } catch (error) {
      console.error(error);
      showAlert({
        duration: 5000,
        message: 'Gagal menampilkan data',
        severity: 'warning',
        vertical: 'bottom',
        horizontal: 'center',
      });
      throw error;
    } finally {
      setPreloading(false);
    }
  };

  const getDetailSK = async (id: any, user_id?: any) => {
    try {
      const res = await getDetailSuratKeluar(id, user_id);
      setDetailSK(res);
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  // Delete Surat Keluar
  const deleteKeluarSurat = async (id: string) => {
    try {
      const response = await deleteSuratKeluar(id);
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

  const getPreview = async (id: string, isGenerateSum?: any) => {
    setPdfPreload(true);
    try {
      const response = await getPreviewSuratKeluar(id, isGenerateSum);
      const url = URL.createObjectURL(base64toBlob(response));
      setPdfFile(url);
    } catch (error) {
      console.error(error);
      throw error;
    } finally {
      setPdfPreload(false);
    }
  };

  return {
    generateNomorSuratKeluar,
    submitSuratKeluar,
    viewKeluarSurat,
    checkEmergency,
    getDetailSK,
    deleteKeluarSurat,
    getPreview,
    nomor_surat,
    listSuratKeluar,
    loadingSubmit,
    preloading,
    pdfPreload,
    detail_sk,
    pdfFile,
    loadingEmergencyCheck,
  };
};

export default useSuratKeluar;
