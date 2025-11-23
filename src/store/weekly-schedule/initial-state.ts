import type {
  IMemberDetails,
  IMemberScheduleEntry,
  IWeeklyPosition,
} from '@/api/clients/dto/shifts-dto';

export type OpenShiftDetails = {
  date: string;
  isSelectedDateInPast: boolean;
  numberOfOpenShifts: number;
};

export type ShiftDetails = {
  schedule: IMemberScheduleEntry;
  member: {
    fullName: string;
    id: number;
    photoUrl: string;
  };
};

type UpdateShiftData = {
  id: number;
  date: string;
  positionId: number;
  startTime: string;
  endTime: string;
  member: IMemberDetails;
  entries: MemberTimeEntry[];
  allEntries: IMemberScheduleEntry[];
};
export type ApplyBreakData = {
  shift_id: number;
};

export type MemberTimeEntry = {
  startTime: string;
  endTime: string;
  isOvernight: boolean;
};

type AddShiftData = {
  date: string;
  memberFullName: string;
  memberId: number;
  memberPositions: IWeeklyPosition[];
  entries: MemberTimeEntry[];
  allEntries: IMemberScheduleEntry[];
};

type AddOpenShiftData = {
  date: string;
};

export type ModalVariant =
  | 'openShift'
  | 'shiftDetails'
  | 'addShift'
  | 'addOpenShift'
  | 'updateShiftPosition'
  | 'updateShiftTime'
  | 'cancelShift'
  | 'deleteDraftShift'
  | 'applyBreak'
  | null;

type WeeklyScheduleStoreData = {
  openShiftDetails: OpenShiftDetails | null;
  shiftDetails: ShiftDetails | null;
  addShiftData: AddShiftData | null;
  addOpenShiftData: AddOpenShiftData | null;
  updateShiftData: Partial<UpdateShiftData> | null;
  applyBreakData: ApplyBreakData | null;

  isShiftModalOpen: boolean;
  modalType: ModalVariant;
};

type WeeklyScheduleStoreActions = {
  actions: {
    handleSetOpenShiftDetails: (data: OpenShiftDetails) => void;
    handleSetShiftDetails: (data: ShiftDetails) => void;
    handleSetAddShiftData: (data: AddShiftData) => void;
    handleSetAddOpenShiftData: (data: AddOpenShiftData) => void;
    handleSetUpdateShiftData: (data: Partial<UpdateShiftData>) => void;
    handleApplyBreak: (data: ApplyBreakData) => void;

    handleToggleModal: (modalType: ModalVariant) => void;

    clearWeeklyScheduleStore: VoidFunction;
  };
};

export type WeeklyScheduleStore = WeeklyScheduleStoreData &
  WeeklyScheduleStoreActions;

export const WEEKLY_SCHEDULE_INITIAL_STATE: WeeklyScheduleStoreData = {
  addShiftData: null,
  addOpenShiftData: null,
  openShiftDetails: null,
  shiftDetails: null,
  updateShiftData: null,
  applyBreakData: null,

  modalType: null,
  isShiftModalOpen: false,
};
