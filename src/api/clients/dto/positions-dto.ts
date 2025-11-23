import type { IPosition } from '@/api/clients/dto/base-dto';

export interface IOutletPosition {
  outlet_id: number;
  position_id: number;
  position: IPosition;
}
