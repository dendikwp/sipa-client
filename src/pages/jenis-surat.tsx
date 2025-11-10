import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';
import { JenisSuratView } from 'src/sections/jenis-surat/view';

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {`Jenis Surat - ${CONFIG.appName}`}</title>
      </Helmet>

      <JenisSuratView />
    </>
  );
}
