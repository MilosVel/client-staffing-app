import {
  AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosRequestHeaders,
  type InternalAxiosRequestConfig,
} from 'axios';

import TokenService from '@/api/base/services/token-service';
import { getAccessToken, mapPermissionsToGroup, setToken } from '@/store';

interface IAxiosRequestConfigTyped extends AxiosRequestConfig {
  headers: AxiosRequestHeaders;
}

interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

class InterceptorService {
  private isRefreshTokenInProgress = false;
  private tokenService: TokenService;
  private instance: AxiosInstance;

  constructor(instance: AxiosInstance) {
    this.tokenService = new TokenService();
    this.instance = instance;
  }

  private async onHttpRequest(config: IAxiosRequestConfigTyped) {
    const accessToken = getAccessToken();

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
      return config;
    }

    return config;
  }

  private async onHtppResponseError(error: AxiosError) {
    const originalRequest = error.config as CustomAxiosRequestConfig;

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;
      try {
        if (!this.isRefreshTokenInProgress) {
          this.isRefreshTokenInProgress = true;
          const { access_token, refresh_token, permissions } =
            await this.tokenService.refreshToken();
          setToken({
            accessToken: access_token,
            refreshToken: refresh_token,
          });
          mapPermissionsToGroup(permissions);
          originalRequest.headers.Authorization = `Bearer ${access_token}`;
          this.isRefreshTokenInProgress = false;

          return this.instance(originalRequest);
        }
      } catch (error) {
        this.isRefreshTokenInProgress = false;
        if (error instanceof AxiosError && error.response?.status === 401) {
          return Promise.reject(error);
        }
      }
    }

    return Promise.reject(error);
  }

  public setupAxiosInterceptors() {
    this.instance.interceptors.request.use(
      async (request) => this.onHttpRequest(request),
      (error) => Promise.reject(error),
    );

    this.instance.interceptors.response.use(
      (response) => response,
      (error) => this.onHtppResponseError(error),
    );
  }
}

export default InterceptorService;
