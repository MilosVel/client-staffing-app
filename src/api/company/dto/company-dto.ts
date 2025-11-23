import type { IManager, IOutlet, IPermission } from './auth-dto';

export interface ICurrentClient {
  outlet: IOutlet;
  manager: IManager;
  permissions: IPermission[];
}
