export interface IValidateAddressPayload {
  address: string;
  region_code: string;
  locality: string;
}

export interface IValidateAddressResponse {
  address_complete: boolean;
  missing_component_types: string[] | null;
}
export interface IGetTimezoneFromCoordinatesPayload {
  latitude: number;
  longitude: number;
}
