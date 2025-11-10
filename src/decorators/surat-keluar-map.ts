import { FormSK } from './class/surat-keluar.model';

export function mapToFormSK(data: any): FormSK {
  const formSK = new FormSK();

  const exposedProperties = [
    'jenis_surat',
    'jenis_tujuan',
    'tujuan_surat',
    'kategori_surat',
    'pembuat_surat',
    'perihal_surat',
    'tanggal_surat',
    'no_suratkeluar',
    'status_file',
    'status_surat',
    'qr_code',
  ];

  exposedProperties.forEach((property: string) => {
    if (property in data) {
      (formSK as any)[property] = data[property];
    }
  });

  if (data.id_suratkeluar !== undefined && data.id_suratkeluar !== null) {
    (formSK as any).id_suratkeluar = data.id_suratkeluar;
  }

  if (data.file !== undefined && data.file !== null) {
    (formSK as any).file = data.file;
  }

  return formSK;
}
