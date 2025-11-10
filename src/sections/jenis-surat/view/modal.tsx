import * as React from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import useJenisSurat from 'src/hooks/use-jenis-surat';
import { LoadingButton } from '@mui/lab';

type FormDialogProps = {
  open: boolean;
  setOpen: (open: boolean) => void;
  defaultValues?: { id_jenis: string; kode_jenis: string; keterangan_jenis: string; };
  handleReload: () => void;
};

export default function FormDialog({ open, setOpen, defaultValues, handleReload }: FormDialogProps) {
  const { createJenisSurat, editJenisSurat, loading } = useJenisSurat();

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const formJson = Object.fromEntries(formData.entries());
    try {
      if (defaultValues) {
        await editJenisSurat(defaultValues.id_jenis, { ...formJson, id_jenis: defaultValues.id_jenis });
        handleReload();
      } else {
        await createJenisSurat(formJson as { kode_jenis: string; keterangan_jenis: string; });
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
      <DialogTitle>Jenis Surat</DialogTitle>
      <DialogContent>
        <DialogContentText>
          Form dialog ini berfungsi untuk menambahkan/mengubah jenis dari surat.
        </DialogContentText>
        <TextField
          autoFocus
          required
          margin="dense"
          id="kode_jenis"
          name="kode_jenis"
          label="Kode Jenis Surat"
          type="text"
          fullWidth
          variant="standard"
          defaultValue={defaultValues?.kode_jenis || ''}
          inputProps={{ readOnly: !!defaultValues }}
        />
        <TextField
          required
          margin="dense"
          id="keterangan_jenis"
          name="keterangan_jenis"
          label="Keterangan Jenis Surat"
          type="text"
          fullWidth
          variant="standard"
          defaultValue={defaultValues?.keterangan_jenis || ''}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Tutup</Button>
        <LoadingButton type="submit" loading={loading}>Simpan</LoadingButton>
      </DialogActions>
    </Dialog>
  );
}
