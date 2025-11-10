import { useRef, useState, useEffect } from 'react';
import useQRCode from 'src/hooks/use-qrcode';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { DashboardContent } from 'src/layouts/dashboard';
import { Iconify } from 'src/components/iconify';
import { Grid } from '@mui/material';
import SkeletonLoader from 'src/components/skeleton-loader';
import FormDialog from './modal';
import CardQR from '../card-qr';

export function PengaturanQRView() {

  const { viewQRsurat, deleteQRsurat, listQRCode, loading, preloading } = useQRCode();

  const [data, setData] = useState<any[]>([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editData, setEditData] = useState<any | null>(null);
  const reloadTableRef = useRef<() => void>();
  reloadTableRef.current = viewQRsurat;

  const handleClickOpenDialog = () => {
    setEditData(null);
    setOpenDialog(true);
  };

  const handleReload = () => {
    if (reloadTableRef.current) {
      reloadTableRef.current();
    }
  };

  const handleDeleteData = async (id_qr: number) => {
    try {
      await deleteQRsurat(String(id_qr));
      const updatedData = data.filter((item) => item.id !== id_qr);
      setData(updatedData);
      handleReload();
    } catch (error) {
      console.error(error);
    }
  };

  const handleEditData = (dataToEdit: any) => {
    setEditData(dataToEdit);
    setOpenDialog(true);
  };

  useEffect(() => {
    if (!listQRCode && !loading) {
      viewQRsurat();
    }
  }, [listQRCode, viewQRsurat, loading]);

  const qrDataToDisplay = listQRCode || [];

  return (
    <DashboardContent>
      <Box display="flex" alignItems="center" mb={4}>
        <Typography variant="h4" flexGrow={1}>
          Pengaturan QR
        </Typography>
        <Button
          variant="contained"
          color="inherit"
          startIcon={<Iconify icon="mingcute:add-line" />}
          onClick={handleClickOpenDialog}
        >
          File QR
        </Button>
      </Box>

      <Card>
        {preloading ? <SkeletonLoader variant="rectangular" /> :
          <Grid container spacing={2.5} sx={{ padding: '20px 20px' }}>
            {qrDataToDisplay.length > 0 ? (
              qrDataToDisplay.map((qr: any) => (
                <Grid key={qr.id_qr} item xs={12} sm={6} md={3}>
                  <CardQR
                    data={qr}
                    onEdit={handleEditData}
                    onDelete={handleDeleteData}
                    handleReload={handleReload}
                  />
                </Grid>
              ))
            ) : (
              <Box padding={15} width='100%'>
                <Typography variant="body2" color="textSecondary" sx={{ textAlign: 'center' }}>
                  Tidak ada data yang tersedia.
                </Typography>
              </Box>
            )}
          </Grid>
        }
      </Card>

      <FormDialog
        open={openDialog}
        setOpen={setOpenDialog}
        defaultValues={editData === null ? undefined : { ...editData, id_qr: String(editData.id) }}
        handleReload={handleReload}
      />
    </DashboardContent>
  );
}
