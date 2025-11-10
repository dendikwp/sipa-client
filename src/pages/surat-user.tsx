import { Box, Button, Stack } from '@mui/material';
import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Label } from 'src/components/label';
import { CONFIG } from 'src/config-global';
import { SimpleLayout } from 'src/layouts/simple';
import { SuratMasukUser } from 'src/sections/user-surat/view/surat-masuk/surat-masuk-user-list';
import { SuratUser } from 'src/sections/user-surat/view/surat-user/surat-user-list';
import { useUserSuratContext } from './context/surat-user-context';

export default function Page() {
  const currentTime = new Date()
  const currentYear = currentTime.getFullYear()

  const [menuActive, setMenuActive] = useState("surat-masuk");

  const { notif_count, handleFetchSurat } = useUserSuratContext();

  useEffect(() => {
    handleFetchSurat(currentYear);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <Helmet>
        <title> {`Surat Masuk Pengguna - ${CONFIG.appName}`}</title>
      </Helmet>
      <SimpleLayout>
        <Box mb={5}>
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            mt={3}
          >
            <Stack direction="row" spacing={2} alignContent="center" alignItems="center">
              <Button variant={menuActive === "surat-masuk" ? "contained" : "text"} onClick={() => setMenuActive("surat-masuk")} color="inherit">Kotak Surat Masuk</Button>
              <Button variant={menuActive === "surat-saya" ? "contained" : "text"} onClick={() => setMenuActive("surat-saya")} color="inherit">Kotak Surat Saya
                {Number(notif_count) > 0 && <Label color={menuActive === "surat-saya" ? "success" : "error"} style={{ marginLeft: 8 }}>{notif_count}</Label>}
              </Button>
            </Stack>
          </Box>
          {
            menuActive === "surat-masuk" && <SuratMasukUser />
          }
          {
            menuActive === "surat-saya" && <SuratUser />
          }
        </Box>
      </SimpleLayout>
    </>
  );
}
