import React, { useState, useEffect } from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { Box, FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { FileUploader } from 'react-drag-drop-files';
import useTerimaSurat from 'src/hooks/use-surat-masuk';
import useDropdown from 'src/hooks/use-dropdown';
import { Label } from 'src/components/label';
import { LoadingButton } from '@mui/lab';

type FormDialogProps = {
  open: boolean;
  setOpen: (open: boolean) => void;
  defaultValues: any;
  handleReload: () => void;
};

export default function FormDialog({ open, setOpen, defaultValues, handleReload }: FormDialogProps) {

  const { createTerimaSurat, editTerimaSurat, viewKodeSuratMasuk, listKodeSuratMasuk, loading } = useTerimaSurat();
  const { viewTujuan, listTujuan } = useDropdown();

  const fileTypes = ['pdf'];

  useEffect(() => {
    if (!listKodeSuratMasuk) {
      (async () => {
        await viewKodeSuratMasuk();
      })();
    }
  }, [listKodeSuratMasuk, viewKodeSuratMasuk]);


  useEffect(() => {
    viewTujuan();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const formJson = Object.fromEntries(formData.entries());

    if (defaultValues) {
      formJson.id_suratmasuk = defaultValues.id_suratmasuk;
    }

    try {
      if (defaultValues) {
        await editTerimaSurat(defaultValues.id_suratmasuk, formJson);
      } else {
        await createTerimaSurat({ ...formJson });
      }
      handleReload();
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
      <DialogTitle>{defaultValues ? 'Edit Surat Masuk' : 'Form Surat Masuk'}</DialogTitle>
      <DialogContent>
        <DialogContentText mb={2}>
          Silahkan masukkan pengarsipan surat masuk dari surat yang telah diterima, periksa semua form pastikan sudah sesuai sebelum menyimpan.
        </DialogContentText>

        <TextField
          required={!defaultValues?.kode_suratmasuk}
          fullWidth
          margin="dense"
          id="kode_suratmasuk"
          label="Kode Surat Masuk"
          type="text"
          variant="standard"
          name="kode_suratmasuk"
          defaultValue={
            defaultValues?.kode_suratmasuk
              ? defaultValues.kode_suratmasuk
              : listKodeSuratMasuk
          }
          InputLabelProps={{ shrink: true }}
          InputProps={
            defaultValues?.kode_suratmasuk
              ? { readOnly: true }
              : { readOnly: true }
          }
        />


        <TextField
          required
          margin="dense"
          id="nomor_suratmasuk"
          label="Nomor Surat Masuk"
          type="text"
          fullWidth
          variant="standard"
          name="nomor_suratmasuk"
          defaultValue={defaultValues?.nomor_suratmasuk || ''}
          InputLabelProps={{ shrink: true }}
        />

        <TextField
          required
          margin="dense"
          id="pengirim"
          name="pengirim"
          label="Pengirim Surat"
          type="text"
          fullWidth
          variant="standard"
          defaultValue={defaultValues?.pengirim || ''}
          InputLabelProps={{ shrink: true }}
        />
        <FormControl variant="standard" margin="dense" fullWidth sx={{ marginBottom: 1.5 }}>
          <InputLabel id="kategori_surat_label" shrink>
            Kategori Surat
          </InputLabel>
          <Select
            labelId="kategori_surat_label"
            id="kategori_surat"
            name="kategori_surat"
            label="Kategori Surat"
            defaultValue={defaultValues?.kategori_surat || ''}
            required
          >
            <MenuItem disabled value="">
              <em>Pilih Kategori</em>
            </MenuItem>
            <MenuItem value="Rahasia">Rahasia</MenuItem>
            <MenuItem value="Penting">Penting</MenuItem>
            <MenuItem value="Biasa">Biasa</MenuItem>
          </Select>
        </FormControl>
        <FormControl variant="standard" margin="dense" fullWidth sx={{ marginBottom: 1.5 }}>
          <InputLabel id="tujuan_surat_label" shrink>
            Tujuan Surat
          </InputLabel>
          <Select
            labelId="tujuan"
            id="tujuan"
            name="tujuan"
            label="Tujuan Surat"
            defaultValue={defaultValues?.tujuan || ''}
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
        <TextField
          required
          margin="dense"
          id="alamat"
          name="alamat"
          label="Alamat Pengirim"
          type="text"
          InputLabelProps={{ shrink: true }}
          fullWidth
          variant="standard"
          defaultValue={defaultValues?.alamat || ''}
          multiline
          rows={2}
        />
        <TextField
          required
          margin="dense"
          id="tanggal_kirim"
          name="tanggal_kirim"
          label="Tanggal Kirim"
          type="date"
          InputLabelProps={{ shrink: true }}
          fullWidth
          variant="standard"
          sx={{ marginTop: 2 }}
          defaultValue={defaultValues?.tanggal_kirim ? new Date(defaultValues.tanggal_kirim).toISOString().split('T')[0] : ''}
        />

        <TextField
          required
          margin="dense"
          id="tanggal_terima"
          name="tanggal_terima"
          label="Tanggal Terima"
          type="date"
          InputLabelProps={{ shrink: true }}
          fullWidth
          variant="standard"
          sx={{ marginTop: 2 }}
          defaultValue={defaultValues?.tanggal_terima ? new Date(defaultValues.tanggal_terima).toISOString().split('T')[0] : ''}
        />
        <TextField
          required
          margin="dense"
          id="perihal_surat"
          name="perihal_surat"
          label="Perihal Surat"
          type="text"
          InputLabelProps={{ shrink: true }}
          fullWidth
          variant="standard"
          defaultValue={defaultValues?.perihal_surat || ''}
          multiline
          rows={3}
          sx={{ marginTop: 1.5 }}
        />
        <Box sx={{ marginTop: 1.2 }}>
          <Label sx={{ marginBottom: 1 }}>Digitalisasi Surat</Label>
          <FileUploader name="file" types={fileTypes} />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Tutup</Button>
        <LoadingButton type="submit" loading={loading}>Simpan</LoadingButton>
      </DialogActions>
    </Dialog>
  );
}
