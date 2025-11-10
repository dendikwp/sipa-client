import { useState } from 'react';
import {
  dropdownJenisSurat,
  dropdownPenerimaSuratInternal,
  dropdownTahun,
  dropdownTujuan,
} from 'src/services/dropdownService';

const useDropdown = () => {
  const [listTahun, setListTahun] = useState([]);
  const [listTujuan, setlistTujuan] = useState([]);
  const [listJenisSurat, setListJenisSurat] = useState([]);
  const [listPenerimaSurat, setListPenerimaSurat] = useState<any>([]);

  const viewTahun = async () => {
    try {
      const response = await dropdownTahun();
      setListTahun(response);
    } catch (error) {
      console.error('Error fetching tahun:', error);
      throw error;
    }
  };

  const viewTujuan = async () => {
    try {
      const response = await dropdownTujuan();
      setlistTujuan(response);
    } catch (error) {
      console.error('Error fetching tujuan:', error);
      throw error;
    }
  };

  const viewJenisSurat = async () => {
    try {
      const response = await dropdownJenisSurat();
      setListJenisSurat(response);
    } catch (error) {
      console.error('Error fetching jenis surat:', error);
      throw error;
    }
  };

  const viewPenerimaSurat = async () => {
    try {
      const response = await dropdownPenerimaSuratInternal();
      setListPenerimaSurat([
        {
          id: 'Semua Internal',
          user_name: 'Semua Internal',
          user_id: '010',
          posisi1: '',
        },
        ...response,
      ]);
    } catch (error) {
      console.error('Error fetching penerima surat:', error);
      throw error;
    }
  };

  return {
    viewTahun,
    viewTujuan,
    viewJenisSurat,
    viewPenerimaSurat,
    listTahun,
    listTujuan,
    listJenisSurat,
    listPenerimaSurat,
  };
};

export default useDropdown;
