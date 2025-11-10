import { Box } from '@mui/material';
import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';
import { SimpleLayout } from 'src/layouts/simple';
import { QrCheckView } from 'src/sections/qr-check/view';

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {`QR Check - ${CONFIG.appName}`}</title>
      </Helmet>

      <SimpleLayout>
        <Box mb={5}>
          <QrCheckView />
        </Box>
      </SimpleLayout>
    </>
  );
}
