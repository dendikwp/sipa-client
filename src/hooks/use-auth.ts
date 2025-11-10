import { useState } from 'react';
import { DikiAlert } from 'src/components/alert-snackbar';
import { decryptAes, encryptAes } from 'src/utils/crypto-aes';
import { setAuthToken } from 'src/utils/set-auth-token';
import { jwtDecode, JwtPayload } from "jwt-decode";
import { login, switchAccess } from '../services/authService';

const useAuth = () => {
  const [loading, setLoading] = useState(false);

  const showAlert = DikiAlert();

  const signIn = async (credentials: any) => {
    try {
      setLoading(true);
      const res = await login(credentials);
      setAuthToken(res.tokens?.access.token);
      const encryptedAccess = encryptAes(res.tokens?.access.token);
      const encryptedRefresh = encryptAes(res.tokens?.refresh.token);
      const encryptedAppAccess = encryptAes(JSON.stringify(res.app_access))

      if (encryptedAccess && encryptedRefresh && encryptedAppAccess) {
        localStorage.setItem("_accessToken", encryptedAccess);
        localStorage.setItem("_refreshToken", encryptedRefresh);
        localStorage.setItem("_appAccess", encryptedAppAccess)
        window.location.replace('/home');
      } else {
        showAlert({
          duration: 5000,
          message: "failed to setting up credentials!",
          severity: "error",
          vertical: "top",
          horizontal: "center",
        })
      }
    } catch (error) {
      showAlert({
        duration: 5000,
        message: error.response.data.message ?? "somnething went wrong, please check username & password",
        severity: "error",
        vertical: "top",
        horizontal: "center",
      })
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const signOut = () => {
    localStorage.clear();
    setAuthToken(null);
    window.location.replace('/');
  };

  function getTokenRemainingTime(token: string): number {
    if (!token) return 0;

    try {
      const decoded = jwtDecode<JwtPayload>(token);
      const now = Math.floor(Date.now() / 1000);

      return decoded.exp ? decoded.exp - now : -1;
    } catch (error) {
      return -1;
    }
  }

  function startTokenCheck() {
    const refreshToken = localStorage.getItem('_refreshToken');
    const decryptedTokenRefresh = decryptAes(refreshToken);

    if (!decryptedTokenRefresh) return;

    const remainingTime = getTokenRemainingTime(decryptedTokenRefresh) * 1000;

    if (remainingTime < 0) {
      signOut();
    } else {
      setTimeout(() => {
        signOut();
      }, remainingTime);
    }
  }

  const switchAccessApp = async (id: any) => {
    const res = await switchAccess({ level_id_encrypted: id })
    const encryptedAccess = encryptAes(res.access.token);
    const encryptedRefresh = encryptAes(res.refresh.token);

    if (encryptedAccess && encryptedRefresh) {
      localStorage.setItem("_accessToken", encryptedAccess);
      localStorage.setItem("_refreshToken", encryptedRefresh);
      window.location.reload();
    } else {
      showAlert({
        duration: 5000,
        message: "failed to setting up access app!",
        severity: "error",
        vertical: "top",
        horizontal: "center",
      })
    }
  };

  return {
    signIn,
    signOut,
    startTokenCheck,
    switchAccessApp,
    loading,
  };
};

export default useAuth;
