import { Icon } from '@iconify/react';
import { LoadingButton } from '@mui/lab';
import { Button, Skeleton } from '@mui/material';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { Viewer, Worker } from '@react-pdf-viewer/core';
import { defaultLayoutPlugin } from '@react-pdf-viewer/default-layout';
import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Iconify } from 'src/components/iconify';
import useSuratKeluar from 'src/hooks/use-surat-keluar';
import useSuratUser from 'src/hooks/use-surat-user';
import { DashboardContent } from 'src/layouts/dashboard';
import { userData } from 'src/utils/auth-data';

export function DetailSurat() {
  const navigate = useNavigate();
  const params = useParams();

  const defaultLayout = defaultLayoutPlugin();

  const { getDetailSurat, signDocument, pdfFile, pdfPreload, loading } = useSuratUser();
  const {
    getDetailSK,
    detail_sk,
  }: {
    getDetailSK: Function,
    detail_sk: any,
  } = useSuratKeluar();

  const Signing = async () => {
    await signDocument(params.id_surat);
    await getDetailSK(params.id_surat, userData()?.uid);
    if (params.id_surat) {
      getDetailSurat(params.id_surat);
    }
  };

  useEffect(() => {
    if (params.id_surat) {
      if (params.type === 'view') {
        getDetailSurat(params.id_surat, userData()?.uid);
      } else if (params.type === 'sign-page') {
        getDetailSurat(params.id_surat);
        getDetailSK(params.id_surat, userData()?.uid);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  return (
    <DashboardContent>
      <Box mt={4}>
        <Grid container spacing={2}>
          <Grid item xs={12} lg={6} md={6} sm={6}>
            <Box display="flex" alignItems="center">
              <Icon
                icon="ion:arrow-back-outline"
                width="25px"
                style={{ cursor: 'pointer' }}
                onClick={() => navigate(`/surat-user`)}
              />
              <Typography variant="h3" sx={{ ml: 2 }}>
                Detail Surat
              </Typography>
            </Box>
          </Grid>

          {params.type === 'view' ? null : params.type === 'sign-page' && detail_sk.sign_status === "not verified yet" ?
            <Grid item xs={12} lg={6} md={6} sm={6}>
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
                <LoadingButton
                  variant="contained"
                  color="inherit"
                  startIcon={<Iconify icon="mdi:sign" />}
                  style={{ marginTop: '10px' }}
                  loading={loading}
                  onClick={Signing}
                >
                  Tanda Tangani
                </LoadingButton>
              </Box>
            </Grid> : null
          }

          <Grid item xs={12} md={12} mb={10}>
            {pdfPreload ?
              <Skeleton variant="rectangular" animation="wave" height="100vh" sx={{ borderRadius: '10px' }} />
              :
              <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js">
                <Viewer fileUrl={pdfFile || "/dummy.pdf"}
                  plugins={[defaultLayout]}
                />
              </Worker>
            }
          </Grid>
        </Grid>
      </Box>
    </DashboardContent>
  );
}
