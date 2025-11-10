import { Icon } from '@iconify/react/dist/iconify.js'

export const navData = [
  {
    title: 'Home',
    path: '/home',
    icon: <Icon icon="solar:home-smile-bold-duotone" style={{width: '100%', height: '100%'}}/>
  },
  {
    title: 'Surat Keluar',
    path: '/surat-keluar',
    icon: <Icon icon="solar:letter-bold-duotone" style={{width: '100%', height: '100%'}}/>,
  },
  {
    title: 'Daftar Jenis Surat',
    path: '/jenis-surat',
    icon: <Icon icon="solar:bill-list-bold-duotone" style={{width: '100%', height: '100%'}}/>,
  },
  {
    title: 'Pengaturan QR',
    path: '/pengaturan-qr',
    icon: <Icon icon="solar:qr-code-bold-duotone" style={{width: '100%', height: '100%'}}/>,
  }
];
