import { Card, CardContent, Typography, Button, Box, Grid, Skeleton } from "@mui/material";
import { DashboardContent } from "src/layouts/dashboard";
import { Worker, Viewer } from '@react-pdf-viewer/core';
import { defaultLayoutPlugin } from '@react-pdf-viewer/default-layout';
import { Iconify } from "src/components/iconify";
import useQRCode from "src/hooks/use-qrcode";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import useSuratUser from "src/hooks/use-surat-user";

export function QrCheckView() {

  const { viewQRCheck, preloading, metadataQRCode, } = useQRCode();
  const { getDetailSurat, pdfFile, pdfPreload } = useSuratUser();
  const params = useParams();
  const defaultLayout = defaultLayoutPlugin();

  useEffect(() => {
    if (params.id_surat) {
      viewQRCheck(params.id_surat, params.rektor_id);
      getDetailSurat(params.id_surat);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  const { id_suratkeluar, iat, ...filteredJsonData } = (metadataQRCode as any) || {};

  return (
    <DashboardContent>
      <Box display="flex" alignItems="center" mb={2} mt={4}>
        <Typography variant="h4" flexGrow={1}>
          Verifikasi QR Code
        </Typography>
      </Box>
      <Grid container spacing={2}>
        <Grid item xs={12} lg={5}>
          <Card sx={{ textAlign: "center", padding: 2, boxShadow: 3 }}>
            <CardContent>
              {/* @ts-ignore */}
              {preloading && metadataQRCode?.sign_status ?
                <Skeleton variant="rectangular" animation="wave" height="200px" sx={{ borderRadius: '10px' }} />
                :
                <>
                  {/* @ts-ignore */}
                  {metadataQRCode?.sign_status ?
                    <>
                      <Iconify
                        // @ts-ignore
                        icon={metadataQRCode?.sign_status === "Approved" ? "duo-icons:approved" : "lets-icons:cancel-duotone"}
                        width="100px"
                        // @ts-ignore
                        color={metadataQRCode?.sign_status === "Approved" ? "green" : "red"}
                      />
                      <Typography
                        variant="h6"
                        // @ts-ignore
                        color={metadataQRCode?.sign_status === "Approved" ? "green" : "red"}
                        textAlign="center">
                        {/* @ts-ignore */}
                        {metadataQRCode?.sign_status === "Approved" ? "QR Code Approved" : "QR Code Not Approved Yet"}
                      </Typography>
                    </>
                    : null}
                </>
              }
              {preloading ?
                <Skeleton variant="rectangular" animation="wave" height="250px" sx={{ borderRadius: '10px', marginTop: 2 }} /> :
                <>
                  <Typography variant="h6" mt={5} textAlign="left">QR Metadata:</Typography>
                  <pre style={{ whiteSpace: "pre-wrap", wordWrap: "break-word", textAlign: "left" }}>
                    {JSON.stringify(filteredJsonData, null, 2)}
                  </pre>
                </>
              }
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} lg={6} maxHeight="120vh">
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
    </DashboardContent>
  );
}
