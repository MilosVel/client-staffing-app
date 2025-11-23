export type GlobalFilters = Partial<{
  page: number;
  page_size: number;
  role_id: string;
  status: string;
  name: string;
  full_name: string;
  role_name: string;
  contact_type: string | number;
  sort: string;
  start_time: string;
  order_by: string;
  position_id: string;
  member_id: number;
  outlet_id: number;
  member_ids: number[];
  start_date: string;
}>;
