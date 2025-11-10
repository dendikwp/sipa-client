import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';

import { _tasks, _posts, _timeline } from 'src/_mock';
import { Icon } from '@iconify/react/dist/iconify.js'
import { AnalyticsWidgetSummary } from '../analytics-widget-summary';

export function OverviewSurat() {
  return (
    <>
      <Typography variant="h4" sx={{ mb: { xs: 3, md: 3 } }}>
        Hai, Selamat Datang 👋
      </Typography>

      <Grid container spacing={3}>
        <Grid xs={12} sm={6} md={3}>
          <AnalyticsWidgetSummary
            title="Surat Masuk"
            total={3}
            icon={<Icon icon="solar:home-smile-bold-duotone" style={{ width: '100%', height: '100%' }} />}
          />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <AnalyticsWidgetSummary
            title="Surat Keluar"
            total={437}
            color="secondary"
            icon={<Icon icon="solar:letter-bold-duotone" style={{ width: '100%', height: '100%' }} />}
          />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <AnalyticsWidgetSummary
            title="Surat Darurat"
            total={36}
            color="warning"
            icon={<Icon icon="solar:danger-square-bold-duotone" style={{ width: '100%', height: '100%' }} />}
          />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <AnalyticsWidgetSummary
            title="Surat non Darurat"
            total={400}
            color="success"
            icon={<Icon icon="solar:letter-opened-bold-duotone" style={{ width: '100%', height: '100%' }} />}
          />
        </Grid>
      </Grid>
    </>
  );
}
