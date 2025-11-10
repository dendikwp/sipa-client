import { useEffect, useRef, useState } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from '@mui/material/InputAdornment';
import ReCAPTCHA from 'react-google-recaptcha';

import { Iconify } from 'src/components/iconify';
import useAuth from 'src/hooks/use-auth';
import { DikiAlert } from 'src/components/alert-snackbar';

import "./style.css"

const delay_time_captcha = 1500;

export function SignInView() {
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const showAlert = DikiAlert();

  const [captchaForm, setCaptchaForm] = useState({
    callback: "not fired",
    load: false,
    expired: "false",
    recaptchaLoaded: false
  });

  const { signIn, loading } = useAuth()

  const [loginForm, setLoginForm] = useState({ username: "", password: "" });

  const handleChangeInput = (e: { target: { name: any; value: any; }; }) => {
    setLoginForm((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value
    }))
  }

  const [showPassword, setShowPassword] = useState(false);

  const asyncScriptOnLoad = () => {
    setCaptchaForm(prevState => ({
      ...prevState,
      callback: "called!",
      recaptchaLoaded: true
    }));
  };

  useEffect(() => {
    setTimeout(() => {
      setCaptchaForm(prevState => ({
        ...prevState,
        load: true
      }));
    }, delay_time_captcha);
  }, []);

  const handleSignIn = async () => {
    const token = await recaptchaRef.current?.executeAsync();
    if (!token) {
      showAlert({
        duration: 3000,
        message: "Tunggu beberapa saat untuk verifikasi reCAPTCHA!.",
        severity: "warning",
        vertical: "top",
        horizontal: "center",
      });
      return;
    }

    await signIn({ ...loginForm, g_recaptcha_token: token });
  }

  const renderForm = (
    <Box display="flex" flexDirection="column" alignItems="flex-start">
      <TextField
        fullWidth
        name="username"
        label="Username/No. Pegawai"
        placeholder="ex. 3372"
        InputLabelProps={{ shrink: true }}
        sx={{ mb: 3 }}
        onChange={handleChangeInput}
      />

      <TextField
        fullWidth
        name="password"
        label="Password"
        placeholder="ketikkan password"
        InputLabelProps={{ shrink: true }}
        type={showPassword ? 'text' : 'password'}
        onChange={handleChangeInput}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                <Iconify icon={showPassword ? 'solar:eye-bold' : 'solar:eye-closed-bold'} />
              </IconButton>
            </InputAdornment>
          ),
        }}
        sx={{ mb: 3 }}
      />
      <ReCAPTCHA
        ref={recaptchaRef}
        size='invisible'
        sitekey={import.meta.env.VITE_SITE_KEY_CAPTCHA}
        asyncScriptOnLoad={asyncScriptOnLoad}
        className='grecaptcha-badge'
      />

      <LoadingButton
        fullWidth
        size="large"
        type="submit"
        color="inherit"
        variant="contained"
        onClick={handleSignIn}
        loading={loading}
      >
        Masuk
      </LoadingButton>
    </Box>
  );

  return (
    <>
      <Box gap={1.5} display="flex" flexDirection="column" alignItems="center" sx={{ mb: 5 }}>
        <Typography variant="h5">Masuk SIPA</Typography>
        <Typography variant="body2" color="text.secondary">
          Tidak punya akun?
          <Link variant="subtitle2" sx={{ ml: 0.5 }}
            href="https://api.whatsapp.com/send/?phone=62882002552992&text&type=phone_number&app_absent=0"
            target="_blank">
            Hubungi tim teknis
          </Link>
        </Typography>
      </Box>

      {renderForm}

      <Divider sx={{ my: 3, '&::before, &::after': { borderTopStyle: 'dashed' } }} />
      <Typography
        variant="overline"
        sx={{ color: 'text.secondary', fontWeight: 'fontWeightLight', textTransform: 'none', textAlign: 'center' }}
      >
        Sistem Pengarsipan Surat Institut Asia Malang © UPT-SI Asia.
        <br />
        This site is protected by reCAPTCHA and the Google
        <br /> 
        <a href="https://policies.google.com/privacy">Privacy Policy</a> and <a href="https://policies.google.com/terms">Terms of Service</a> apply.
      </Typography>
    </>
  );
}
