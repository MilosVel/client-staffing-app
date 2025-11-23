import { BaseApi } from '@/api/base/base-api';
import type { IPermission, IRole } from '@/api/company/dto/auth-dto';
import type { IPermissionsModesResponse } from '@/api/outlets/dto/outlets-dto';

class RolesApi extends BaseApi {
  constructor(url: string) {
    super(url);
  }

  public async getRoles() {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IRole[]>('/roles');

    return data;
  }

  public async getPermissionsModes() {
    const api = this.getAxiosInstance();

    const { data } =
      await api.get<IPermissionsModesResponse[]>(`/permission/modes`);
    return data;
  }

  public async getRolePermissions(roleId: number) {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IPermission[]>(`/permissions/${roleId}`);

    return data;
  }
}

export const rolesApi = new RolesApi('/company');
