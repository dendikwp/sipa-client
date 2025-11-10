import { lazy, Suspense, useEffect } from 'react';
import { Outlet, Navigate, useRoutes } from 'react-router-dom';

import Box from '@mui/material/Box';
import LinearProgress, { linearProgressClasses } from '@mui/material/LinearProgress';

import { varAlpha } from 'src/theme/styles';
import { AuthLayout } from 'src/layouts/auth';
import { DashboardLayout } from 'src/layouts/dashboard';
import FormSuratKeluar from 'src/sections/surat-keluar/view/form';
import { ProtectedRoute } from 'src/components/route-guard/protected-guard';
import { PublicRoute } from 'src/components/route-guard/public-guard';
import useAuth from 'src/hooks/use-auth';
import { UserSuratProvider } from 'src/pages/context/surat-user-context';
import { ProtectedDashboard } from 'src/components/route-guard/dashboard-guard';

export const SignInPage = lazy(() => import('src/pages/sign-in'));
export const HomePage = lazy(() => import('src/pages/home'));
export const SuratKeluarPage = lazy(() => import('src/pages/surat-keluar'));
export const JenisSuratPage = lazy(() => import('src/pages/jenis-surat'));
export const PengaturanQRPage = lazy(() => import('src/pages/pengaturan-qr'));
export const Page404 = lazy(() => import('src/pages/page-not-found'));
export const SuratUser = lazy(() => import('src/pages/surat-user'));
export const DetailSuratUser = lazy(() => import('src/pages/detail-surat-user'));
export const DashboardRedirect = lazy(() => import('src/pages/redirect-dashboard'));
export const QRCheck = lazy(() => import('src/pages/qr-check'));

const renderFallback = (
  <Box display="flex" alignItems="center" justifyContent="center" flex="1 1 auto">
    <LinearProgress
      sx={{
        width: 1,
        maxWidth: 320,
        bgcolor: (theme) => varAlpha(theme.vars.palette.text.primaryChannel, 0.16),
        [`& .${linearProgressClasses.bar}`]: { bgcolor: 'text.primary' },
      }}
    />
  </Box>
);

export function Router() {
  const { startTokenCheck } = useAuth();

  useEffect(() => {
    startTokenCheck();
  }, [startTokenCheck]);

  return useRoutes([
    {
      element: (
        <Suspense fallback={renderFallback}>
          <ProtectedRoute>
            <DashboardLayout>
              <Outlet />
            </DashboardLayout>
          </ProtectedRoute>
        </Suspense>
      ),
      children: [
        { path: 'home', element: <HomePage /> },
        { path: 'surat-keluar', element: <SuratKeluarPage /> },
        { path: 'surat-darurat', element: <SuratKeluarPage /> },
        { path: 'jenis-surat', element: <JenisSuratPage /> },
        { path: 'pengaturan-qr', element: <PengaturanQRPage /> },
      ],
    },
    {
      element: (
        <PublicRoute>
          <AuthLayout>
            <SignInPage />
          </AuthLayout>
        </PublicRoute>
      ),
      index: true
    },
    {
      path: '404',
      element: <Page404 />,
    },
    {
      path: 'surat-keluar/form/:id_surat?',
      element: (
        <Suspense fallback={renderFallback}>
          <ProtectedRoute>
            <FormSuratKeluar />
          </ProtectedRoute>
        </Suspense>
      )
    },
    {
      path: 'surat-user',
      element: (
        <ProtectedDashboard>
          <UserSuratProvider>
            <SuratUser />
          </UserSuratProvider>
        </ProtectedDashboard>
      ),
    },
    {
      path: 'detail-surat/:id_surat/:type?',
      element: (
        <ProtectedDashboard>
          <DetailSuratUser />
        </ProtectedDashboard>
      ),
    },
    {
      path: 'dashboard-redirect',
      element: <DashboardRedirect />,
    },
    {
      path: 'qr-check/:id_surat?/:rektor_id?',
      element: <QRCheck />,
    },
    {
      path: '*',
      element: <Navigate to="/404" replace />,
    },
  ]);
}
