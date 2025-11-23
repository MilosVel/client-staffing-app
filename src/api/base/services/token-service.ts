import axios, { type AxiosInstance } from 'axios';

import type { IUpdateTokenResponse } from '@/api/company/dto/auth-dto';
import { getRefreshToken } from '@/store/token/token-store';

class TokenService {
  private instance: AxiosInstance;

  constructor() {
    this.instance = axios.create({
      baseURL: `${import.meta.env.VITE_APP_API_URL}/api/company`,
    });
  }

  public async refreshToken() {
    const { data } = await this.instance.get<IUpdateTokenResponse>(
      '/update_token',
      {
        headers: {
          Authorization: `Bearer ${getRefreshToken()}`,
        },
        withCredentials: true,
      },
    );

    return data;
  }
}

export default TokenService;
