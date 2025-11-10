import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { SuratKeluarView } from 'src/sections/surat-keluar/view';

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {`Surat Keluar - ${CONFIG.appName}`}</title>
      </Helmet>

      <SuratKeluarView />
    </>
  );
}
