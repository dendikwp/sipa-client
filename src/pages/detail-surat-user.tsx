import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';
import { SimpleLayout } from 'src/layouts/simple';
import { DetailSurat } from 'src/sections/user-surat/view/detail-surat';

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {`Detail Surat - ${CONFIG.appName}`}</title>
      </Helmet>
      <SimpleLayout>
        <DetailSurat />
      </SimpleLayout>
    </>
  );
}
