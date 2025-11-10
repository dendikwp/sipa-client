import Box from '@mui/material/Box';
import useDropdown from 'src/hooks/use-dropdown';
import Drawer from '@mui/material/Drawer';
import MUISelect from '@mui/material/Select';
import { Button, Divider, FormControl, Grid, IconButton, InputLabel, MenuItem, Typography } from '@mui/material';
import Select from 'react-select';
import { useEffect, useState } from 'react';
import { Icon } from '@iconify/react';
import "../style.css";

type FilterDrawerProps = {
  toggleDrawer: (open: boolean) => () => void;
  openDrawer: boolean;
  onApplyFilter: (filters: { kategori_surat: string; tahun_surat: any }) => void;
};

export default function FilterDrawer({ toggleDrawer, openDrawer, onApplyFilter }: FilterDrawerProps) {
  const { viewTahun, listTahun } = useDropdown();
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 2020 }, (_, i) => ({
    value: (2021 + i).toString(),
    label: (2021 + i).toString(),
  }));

  const [kategoriSurat, setKategoriSurat] = useState('');
  const [tahunSurat, setTahunSurat] = useState<any>(currentYear);

  const handleApplyFilter = () => {
    onApplyFilter({
      kategori_surat: kategoriSurat || 'All',
      tahun_surat: tahunSurat
    });
    toggleDrawer(false);
  };

  useEffect(() => {
    if (!listTahun) {
      (async () => {
        await viewTahun();
      })();
    }
  }, [listTahun, viewTahun]);

  return (
    <Drawer open={openDrawer} anchor="right" onClose={toggleDrawer(false)}>
      <Box sx={{ width: 260, display: 'flex', flexDirection: 'column', height: '100vh' }} role="presentation">
        <Grid container spacing={2}>
          <Grid item xs={8} lg={8}>
            <Typography padding="15px 0 15px 20px">
              Filter Data
            </Typography>
          </Grid>
          <Grid item xs={4} lg={4}>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
              <IconButton
                onClick={toggleDrawer(false)}
                style={{ cursor: 'pointer', marginTop: 9, marginRight: 7 }}
              >
                <Icon
                  icon="ic:round-close"
                  width="20px"
                />
              </IconButton>
            </Box>
          </Grid>
        </Grid>
        <Divider />
        <Box sx={{ flexGrow: 1, padding: '10px 15px' }}>
          <Box mt={0.5} mb={0.6}>
            <Select
              name="tahun_surat"
              options={years}
              classNamePrefix="select"
              placeholder="Tahun Surat"
              defaultValue={years.find((year) => year.value === currentYear.toString())}
              onChange={(selected) => setTahunSurat(selected?.value || '')}
            />
            {/* jangan dihapus karena buat percobaan */}
            {/* <Select
              name="tahun_surat"
              options={(listTahun || []).map((year) => ({ value: year, label: year }))}
              classNamePrefix="select"
              placeholder="Tahun Surat"
              defaultValue={listTahun?.includes(currentYear) ? { value: currentYear, label: currentYear } : undefined}
              onChange={(selected) => setTahunSurat(selected?.value || '')}
            /> */}
          </Box>

          <FormControl fullWidth margin="dense">
            <InputLabel id="kategori-surat-label">Kategori Surat</InputLabel>
            <MUISelect
              labelId="kategori-surat-label"
              label="Kategori Surat"
              id="kategori-surat-select"
              value={kategoriSurat}
              onChange={(e) => setKategoriSurat(e.target.value)}
            >
              <MenuItem value="Rahasia">Rahasia</MenuItem>
              <MenuItem value="Penting">Penting</MenuItem>
              <MenuItem value="Biasa">Biasa</MenuItem>
            </MUISelect>
          </FormControl>
        </Box>
        <Box padding="15px">
          <Button
            variant="contained"
            color="inherit"
            fullWidth
            sx={{ marginTop: 1 }}
            onClick={handleApplyFilter}
          >
            Terapkan
          </Button>
          <Button
            variant="outlined"
            color="inherit"
            fullWidth
            sx={{ marginTop: 1 }}
            onClick={() => {
              setKategoriSurat('');
              setTahunSurat(currentYear);
            }}
          >
            Reset
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
}
