import { Box, CircularProgress, Typography } from '@mui/material';
import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useSearchParams } from 'react-router-dom';

import { CONFIG } from 'src/config-global';
import useSuratUser from 'src/hooks/use-surat-user';
import { SimpleLayout } from 'src/layouts/simple';
import { encryptAes } from 'src/utils/crypto-aes';

export default function Page() {
  const [searchParams] = useSearchParams();
  const { redirectDashboard } = useSuratUser();

  const creds = searchParams.get("creds");

  useEffect(() => {
    if (creds) {
      redirectDashboard(creds);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [creds]);
  return (
    <>
      <Helmet>
        <title> {`Redirecting to Dashboard - ${CONFIG.appName}`}</title>
      </Helmet>

      <SimpleLayout>
        <Box
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "80vh",
          }}
        >
          <CircularProgress />&nbsp;&nbsp;&nbsp;
          <Typography>Redirecting to Dashboard...</Typography>
        </Box>
      </SimpleLayout>

    </>
  );
}
