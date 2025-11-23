import type { IOutlet } from '@/api/company/dto/auth-dto';

export interface IPermissionsModesResponse {
  id: number;
  name: string;
}

export interface IGetOutletListResponse {
  outlets: IOutlet[];
  page: number;
  page_size: number;
  total_pages: number;
}

export interface IContactType {
  id: string;
  name: string;
}

export interface IOutletBusinessType {
  id: string;
  name: string;
}

export interface IOutletStatus {
  id: string;
  name: string;
}

export interface IMainManager {
  id: number;
  title: string;
  full_name: string;
  phone_number: string;
  status: string;
}

export interface IManager extends IMainManager {
  phone_number: string;
  user: {
    id: number;
    email: string;
    user_type: string;
    is_created: true;
  };
  photo_url: string;
}

export interface IOutletManager {
  manager: IManager;
  outlet_manager: {
    outlet_id: number;
    manager_id: number;
    role_id: number;
    contact_type: string;
    phone_number: string;
  };
}
