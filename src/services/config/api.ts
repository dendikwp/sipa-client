import axios from 'axios';
import { decryptAes, encryptAes } from 'src/utils/crypto-aes';

export const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

API.interceptors.request.use(
  (config) => {
    const loginUrls = [
      'v1/auth/login',
      'v1/auth/dashboard-auth',
      'v1/qr/check',
      'v1/suratkeluar/preview',
    ];

    if (loginUrls.some((url) => config.url?.includes(url))) {
      return config;
    }

    let _accessToken;
    if (sessionStorage.getItem('_typeApp') === 'dashboard-staff') {
      _accessToken = sessionStorage.getItem('_accessToken') || '';
    } else {
      _accessToken = localStorage.getItem('_accessToken') || '';
    }
    if (!_accessToken) {
      throw new Error('Refresh token not available');
    }

    const decryptedToken = decryptAes(_accessToken);

    if (config.headers) {
      config.headers.set('Authorization', `Bearer ${decryptedToken}`);
    } else {
      config.headers = new axios.AxiosHeaders();
      config.headers.set('Authorization', `Bearer ${decryptedToken}`);
    }

    return config;
  },
  (error) => Promise.reject(error)
);

API.interceptors.response.use(
  (response) => response,
  async (error) => {
    const config = error?.config;
    if (error?.response?.status === 401 && !config?.sent) {
      config.sent = true;

      let refreshToken;
      if (sessionStorage.getItem('_typeApp') === 'dashboard-staff') {
        refreshToken = sessionStorage.getItem('_refreshToken');
      } else {
        refreshToken = localStorage.getItem('_refreshToken');
      }
      if (!refreshToken) {
        throw new Error('Refresh token not available');
      }

      const decryptedToken = decryptAes(refreshToken);

      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/v1/auth/refresh-tokens`,
        {
          refreshToken: decryptedToken,
        }
      );

      const { access, refresh } = response.data;

      if (!access || !refresh) {
        throw new Error('New token not served in server');
      }

      const encryptedAccessToken = encryptAes(access.token);
      const encryptedRefreshToken = encryptAes(refresh.token);

      if (encryptedAccessToken && encryptedRefreshToken) {
        if (sessionStorage.getItem('_typeApp') === 'dashboard-staff') {
          sessionStorage.setItem('_accessToken', encryptedAccessToken);
          sessionStorage.setItem('_refreshToken', encryptedRefreshToken);
        } else {
          localStorage.setItem('_accessToken', encryptedAccessToken);
          localStorage.setItem('_refreshToken', encryptedRefreshToken);
        }
        config.headers = {
          ...config.headers,
          authorization: `Bearer ${access.token}`,
        };
      }

      return axios(config);
    }

    /* eslint-disable prefer-promise-reject-errors */
    if (!error.response) {
      return Promise.reject({
        response: {
          status: 500,
          data: { message: 'Internal Server Error: Server is down or unreachable.' },
        },
      });
    }

    return Promise.reject(error);
  }
);
