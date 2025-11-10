import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';
import { DashboardContent } from 'src/layouts/dashboard';

import { OverviewSurat, SuratMasukTable } from 'src/sections/surat-masuk/view';

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {`Dashboard - ${CONFIG.appName}`}</title>
        <meta name="keywords" content="react,material,kit,application,dashboard,admin,template" />
      </Helmet>
      
      <DashboardContent>
        <OverviewSurat />
        <SuratMasukTable />
      </DashboardContent>
    </>
  );
}
