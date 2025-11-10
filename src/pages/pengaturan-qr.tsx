import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';
import { PengaturanQRView } from 'src/sections/pengaturan-qr/view';

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {`Pengaturan QR - ${CONFIG.appName}`}</title>
      </Helmet>

      <PengaturanQRView />
    </>
  );
}
