import * as React from 'react';
import { useEffect } from 'react';
import { Dialog, DialogActions, DialogContent, DialogTitle, Button, FormControl, InputLabel, Select, MenuItem, Box } from '@mui/material';
import { FileUploader } from 'react-drag-drop-files';
import { Label } from 'src/components/label';
import useQRCode from 'src/hooks/use-qrcode';
import useDropdown from 'src/hooks/use-dropdown';

type FormDialogProps = {
  open: boolean;
  setOpen: (open: boolean) => void;
  defaultValues?: any;
  handleReload: () => void;
};

export default function FormDialog({ open, setOpen, defaultValues, handleReload }: FormDialogProps) {

  const { createQRsurat, editQRsurat } = useQRCode();
  const { viewTujuan, listTujuan } = useDropdown();

  const fileTypes = ['jpg', 'png'];
  const handleClose = () => {
    setOpen(false);
  };

  useEffect(() => {
    viewTujuan();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const formJson = Object.fromEntries(formData.entries());

    if (defaultValues) {
      formJson.id_qr = defaultValues.id_qr;
    }

    try {
      if (defaultValues) {
        await editQRsurat(defaultValues.id_qr, formJson);
        handleReload();
      } else {
        await createQRsurat({ ...formJson });
        handleReload();
      }
      handleClose();
    } catch (error) {
      console.error('Terjadi kesalahan saat menyimpan data:', error);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      PaperProps={{
        component: 'form',
        onSubmit: handleSubmit,
      }}
    >
      <DialogTitle>Upload QR</DialogTitle>
      <DialogContent>
        <FormControl variant="standard" margin="dense" fullWidth>
          <InputLabel id="tujuan-surat-label">Nama Atasan (u/ QR)</InputLabel>
          <Select
            labelId="tujuan-surat-label"
            id="id_atasan"
            name="id_atasan"
            defaultValue={defaultValues?.id_atasan || ''}
            required
          >
            <MenuItem disabled value="">
              <em>Pilih Tujuan</em>
            </MenuItem>
            {listTujuan === null ? (
              <MenuItem value="">
                <em>Data tidak ditemukan</em>
              </MenuItem>
            ) : (
              (listTujuan as Array<any>).map((item) => (
                <MenuItem key={item.id} value={item.id_rektor}>
                  {item.ketkode_rektor} - {item.rektor_name}
                </MenuItem>
              ))
            )}
          </Select>
        </FormControl>
        <Box sx={{ marginTop: 2 }}>
          <Label>QR Code File</Label>
          <FileUploader name="qr_code" types={fileTypes} />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Batal</Button>
        <Button type="submit">Simpan</Button>
      </DialogActions>
    </Dialog>
  );
}
