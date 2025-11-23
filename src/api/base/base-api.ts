import axios, { type AxiosInstance } from 'axios';

import InterceptorService from '@/api/base/services/interseptor-service';

interface IAxiosClientInstanceConfiguration {
  useInterceptors?: boolean;
}

export class BaseApi {
  protected instance: AxiosInstance;
  private interceptorService: InterceptorService;

  constructor(url: string) {
    this.instance = axios.create({
      baseURL: `${import.meta.env.VITE_APP_API_URL}/api${url}`,
      withCredentials: true,
    });
    this.interceptorService = new InterceptorService(this.instance);
  }

  protected getAxiosInstance(
    config: IAxiosClientInstanceConfiguration = {
      useInterceptors: true,
    },
  ) {
    const { useInterceptors } = config;

    if (useInterceptors) {
      this.interceptorService.setupAxiosInterceptors();
    }

    return this.instance;
  }
}
