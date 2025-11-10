import axios from 'axios';
import { parse } from 'path';
import { useCallback, useState } from 'react';
import { DikiAlert } from 'src/components/alert-snackbar';
import {
  fetchListSuratMasukUser,
  fetchListSuratUser,
  getDetailSuratUser,
  redirecttoDashboard,
  signSuratKeluar,
} from 'src/services/suratUserService';
import { base64toBlob } from 'src/utils/blob-converter';
import { decryptAes, encryptAes } from 'src/utils/crypto-aes';
import { setAuthToken } from 'src/utils/set-auth-token';

const useSuratUser = () => {
  const showAlert = DikiAlert();

  const [listTerimaSurat, setListTerimaSurat] = useState(null);
  const [listTerimaSuratTTD, setListTerimaSuratTTD] = useState(null);
  const [notif_count, setNotifCount] = useState(null);
  const [loading, setLoading] = useState(false);
  const [preloading, setPreloading] = useState(true);
  const [pdfPreload, setPdfPreload] = useState<boolean>(false);
  const [pdfFile, setPdfFile] = useState<any>(null);

  const redirectDashboard = async (credentials: any) => {
    let parsedCreds: any;
    const decryptedCreds = decryptAes(credentials);

    if (decryptedCreds) {
      parsedCreds = JSON.parse(decryptedCreds);
    }

    try {
      const res = await redirecttoDashboard(parsedCreds);
      setAuthToken(res.tokens?.access.token);
      const encryptedAccess = encryptAes(res.tokens?.access.token);
      const encryptedRefresh = encryptAes(res.tokens?.refresh.token);
      if (encryptedAccess && encryptedRefresh) {
        sessionStorage.setItem('_accessToken', encryptedAccess);
        sessionStorage.setItem('_refreshToken', encryptedRefresh);
        sessionStorage.setItem('_typeApp', 'dashboard-staff');
        window.location.replace('/surat-user');
      } else {
        showAlert({
          duration: 5000,
          message: 'failed to setting up credentials!',
          severity: 'error',
          vertical: 'top',
          horizontal: 'center',
        });
      }
    } catch (error) {
      showAlert({
        duration: 5000,
        message:
          error.response.data.message ?? 'somnething went wrong, please check username & password',
        severity: 'error',
        vertical: 'top',
        horizontal: 'center',
      });
      throw error;
    }
  };

  const viewListSuratUser = useCallback(async (tahun?: any) => {
    setPreloading(true);
    try {
      const response = await fetchListSuratMasukUser(tahun);
      setListTerimaSurat(response);
    } catch (error) {
      console.error(error);
      throw error;
    } finally {
      setPreloading(false);
    }
  }, []);

  const viewListSuratUserTTD = useCallback(async (tahun?: any) => {
    setPreloading(true);
    try {
      const response = await fetchListSuratUser(tahun);
      setListTerimaSuratTTD(response.data);
      setNotifCount(response.notif_count);
    } catch (error) {
      console.error(error);
      throw error;
    } finally {
      setPreloading(false);
    }
  }, []);

  const getDetailSurat = async (id: string, user_id?: any) => {
    setPdfPreload(true);
    try {
      const response = await getDetailSuratUser(id, user_id);
      const url = URL.createObjectURL(base64toBlob(response));
      setPdfFile(url);
    } catch (error) {
      console.error(error);
      throw error;
    } finally {
      setPdfPreload(false);
    }
  };

  const signDocument = async (id: any) => {
    setLoading(true);
    try {
      await signSuratKeluar(id);
    } catch (error) {
      console.error(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return {
    viewListSuratUser,
    viewListSuratUserTTD,
    getDetailSurat,
    redirectDashboard,
    signDocument,
    listTerimaSurat,
    listTerimaSuratTTD,
    notif_count,
    pdfFile,
    pdfPreload,
    preloading,
    loading,
  };
};

export default useSuratUser;
