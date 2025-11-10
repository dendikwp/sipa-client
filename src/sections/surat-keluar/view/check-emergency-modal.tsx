import { useState, useEffect } from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import useDropdown from 'src/hooks/use-dropdown';
import { LoadingButton } from '@mui/lab';
import { days, months } from 'src/_mock';
import { titleCase } from 'src/utils/title-case';
import useSuratKeluar from 'src/hooks/use-surat-keluar';

type FormDialogProps = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

export default function FormDialog({ open, setOpen }: FormDialogProps) {

  const {
    viewJenisSurat,
    viewTujuan,
    listJenisSurat,
    listTujuan
  }: {
    viewJenisSurat: Function;
    viewTujuan: Function;
    listJenisSurat: any[];
    listTujuan: any[];
  } = useDropdown();

  const {
    checkEmergency,
    loadingEmergencyCheck
  }: {
    checkEmergency: Function,
    loadingEmergencyCheck: boolean
  } = useSuratKeluar();

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const formJson = Object.fromEntries(formData.entries());

    const newForm = {
      ...formJson,
      // eslint-disable-next-line
      kode_jabatan: listTujuan.find(item => item.id_rektor == formJson.id_rektor)?.rektor_id,
      id_jenis: listJenisSurat.find(item => item.kode_jenis === formJson.kode_surat)?.id_jenis
    }

    await checkEmergency(newForm)
  };

  useEffect(() => {
    viewJenisSurat();
    viewTujuan();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      PaperProps={{
        component: 'form',
        onSubmit: handleSubmit,
      }}
    >
      <DialogTitle>Cek Ketersediaan Surat Emergency</DialogTitle>
      <DialogContent>
        <DialogContentText mb={2}>
          Silahkan isi form untuk melanjutkan proses pengecekan surat darurat/emergency.
        </DialogContentText>
        <FormControl variant="standard" margin="dense" fullWidth>
          <InputLabel id="tanggal" shrink>
            Tanggal
          </InputLabel>
          <Select
            labelId="tanggal"
            id="tanggal"
            name="tanggal"
            label="Tanggal"
            required
          >
            <MenuItem disabled value="">
              <em>Pilih Tanggal</em>
            </MenuItem>
            {days.map((day) => (
              <MenuItem key={day.value} value={day.value}>
                {day.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl variant="standard" margin="dense" fullWidth>
          <InputLabel id="bulan" shrink>
            Bulan
          </InputLabel>
          <Select
            labelId="bulan"
            id="bulan"
            name="bulan"
            label="Bulan"
            required
          >
            <MenuItem disabled value="">
              <em>Pilih Bulan</em>
            </MenuItem>
            {months.map((month) => (
              <MenuItem key={month.value} value={month.value}>
                {month.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField
          fullWidth
          margin="dense"
          id="tahun"
          label="Tahun"
          type="text"
          variant="standard"
          name="tahun"
          required
          InputLabelProps={{ shrink: true }}
        />
        <FormControl variant="standard" margin="dense" fullWidth>
          <InputLabel id="kode_surat" shrink>
            Jenis Surat
          </InputLabel>
          <Select
            labelId="kode_surat"
            id="kode_surat"
            name="kode_surat"
            label="kode_surat"
            required
          >
            <MenuItem disabled value="">
              <em>Pilih Jenis Surat</em>
            </MenuItem>
            {listJenisSurat?.map((item: any, index) => (
              <MenuItem key={index} value={item.kode_jenis}>
                {titleCase(item.keterangan_jenis)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl variant="standard" margin="dense" fullWidth>
          <InputLabel id="id_rektor" shrink>
            Pembuat Surat
          </InputLabel>
          <Select
            labelId="id_rektor"
            id="id_rektor"
            name="id_rektor"
            label="id_rektor"
            required
          >
            <MenuItem disabled value="">
              <em>Pilih Pembuat Surat</em>
            </MenuItem>
            {listTujuan?.map((item: any, index) => (
              <MenuItem key={index} value={item.id_rektor}>
                {item.rektor_name} - {item.ketkode_rektor}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Tutup</Button>
        <LoadingButton type="submit" loading={loadingEmergencyCheck}>Lanjutkan</LoadingButton>
      </DialogActions>
    </Dialog>
  );
}
