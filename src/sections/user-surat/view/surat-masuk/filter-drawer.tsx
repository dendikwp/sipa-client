import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import { Button, Divider, Grid, IconButton, TextField, Typography } from '@mui/material';
import { Icon } from '@iconify/react';
import "../../style.css";

type FilterDrawerProps = {
  toggleDrawer: (open: boolean) => () => void;
  openDrawer: boolean;
  setTahun: React.Dispatch<React.SetStateAction<number>>;
  tahun: any;
  onApplyFilter: () => void;
};

export default function FilterDrawer({ toggleDrawer, openDrawer, setTahun, tahun, onApplyFilter }: FilterDrawerProps) {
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
          <TextField
            id="outlined-basic"
            type='text'
            label="Tahun Surat"
            variant="outlined"
            fullWidth
            margin='dense'
            onChange={(e) => setTahun(Number(e.target.value))}
            defaultValue={tahun}
          />
        </Box>
        <Box padding="15px">
          <Button
            variant="contained"
            color="inherit"
            fullWidth
            sx={{ marginTop: 1 }}
            onClick={onApplyFilter}
          >
            Terapkan
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
}
