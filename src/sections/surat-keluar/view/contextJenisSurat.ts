// Context for various types of letters in TypeScript
export const JenisSurat: Record<number, string> = {
  1: 'SURAT EDARAN',
  2: 'INVOICE',
  3: 'SURAT PERJANJIAN',
  4: 'Surat Perjanjian Kerjasama',
  5: 'SURAT PENGANTAR',
  6: 'LAIN-LAIN',
  7: 'SURAT PENGUMUMAN',
  8: 'SURAT KETERANGAN',
  9: 'SURAT KETETAPAN',
  10: 'UNDANGAN',
  13: 'SURAT IJIN KEGIATAN',
  14: 'SURAT PERINTAH',
  23: 'SURAT PERINGATAN',
  24: 'SURAT KUASA',
  25: 'SURAT KERJASAMA',
  26: 'SURAT TUGAS',
  27: 'SURAT KEPUTUSAN',
};

export const valueJenisSurat = (key: number): string => JenisSurat[key] || '-';
