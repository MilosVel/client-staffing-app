import type { ICreateStaffingRequestPayload } from '@/api/clients/dto/shifts-dto';
import type { IOutletManager } from '@/api/outlets/dto/outlets-dto';
import type { Schedule } from '@/features/staffing-request/schema';
import type { OpenShiftSchedule } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/open-shift-schema';
import type { SingleShiftSchedule } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/single-shift-schema';
import {
  BREAK_TYPE,
  MANAGER_TYPES,
  SHIFT_TYPE,
  STAFFING_REQUEST_TYPE,
} from '@/shared/constants';
import { getAddressDetails } from '@/shared/utils/staffing-request/get-address-details';
import { getAddressGeometry } from '@/shared/utils/staffing-request/get-address-geometry';
import {
  formatDateToString,
  formatDateToUTC,
  generateEndDate,
  generateStartDate,
} from '@/utils/format-date';

export function createSingleDayShiftPayload({
  selected_location,
  on_site_contacts,
  outlet_managers,
  outlet_id,
  shift_type,
  shift_location_type,
  parking_type,
  location_instructions,
  schedule,
  start_date,
  member_id,
  timezone,
  status,
  save_template,
  template_name,
  break_from_outlet,
  break_after_work_period_in_minutes,
  break_duration_in_minutes,
}: {
  selected_location: google.maps.places.Place | null;
  on_site_contacts: string[];
  outlet_managers: IOutletManager[];
  outlet_id: number;
  shift_type: string;
  shift_location_type: string;
  parking_type: string;
  location_instructions: string;
  schedule: SingleShiftSchedule[];
  start_date: string;
  member_id: number;
  timezone: string;
  status: string;
  save_template: boolean;
  template_name: string;
  break_from_outlet: string;
  break_after_work_period_in_minutes: number | null;
  break_duration_in_minutes: number | null;
}) {
  const addressDetails = getAddressDetails(
    selected_location?.addressComponents || [],
  );

  const addressGeometry = getAddressGeometry(selected_location?.location);

  const managerIds = new Set(
    on_site_contacts.map((managerId) => managerId) || [],
  );

  const selectedManagersData = outlet_managers.filter((item) =>
    managerIds.has(String(item.manager.id)),
  );

  const primary_contact_id = selectedManagersData.find(
    (selectedManager) =>
      selectedManager.outlet_manager.contact_type === MANAGER_TYPES.MAIN,
  )?.outlet_manager?.manager_id as number;

  const secondary_contact_id =
    selectedManagersData.find(
      (selectedManager) =>
        selectedManager.outlet_manager.contact_type !== MANAGER_TYPES.MAIN,
    )?.outlet_manager?.manager_id ?? null;

  const breakTypeFromShiftType =
    shift_type === SHIFT_TYPE.TRAINING
      ? BREAK_TYPE.NO_BREAK
      : break_from_outlet;

  const isFixedBreakInOutlet = break_from_outlet === BREAK_TYPE.FIXED;

  const payload: ICreateStaffingRequestPayload = {
    outlet_id,
    shift_type,
    break_type: breakTypeFromShiftType,
    break_after_work_period_in_minutes: isFixedBreakInOutlet
      ? break_after_work_period_in_minutes
      : null,
    break_duration_in_minutes: isFixedBreakInOutlet
      ? break_duration_in_minutes
      : null,
    location_type: shift_location_type,
    type: STAFFING_REQUEST_TYPE.SINGLE_SHIFT,
    status,
    country: addressDetails.country,
    state:
      addressDetails.administrative_area_level_1 ||
      addressDetails.administrative_area_level_2 ||
      addressDetails.sublocality_level_1,
    city: addressDetails.locality,
    zip: addressDetails.postal_code,
    street: addressDetails.route,
    street_number: addressDetails.street_number,
    latitude: addressGeometry.lat,
    longitude: addressGeometry.lng,
    parking_type,
    location_instructions,
    primary_contact_id,
    secondary_contact_id,
    save_template,
    name: template_name || null,
    timezone,
    staffing_schedules: schedule.map(
      ({ start_time, end_time, staffing_positions }) => {
        const startTime = generateStartDate(new Date(start_date), start_time);

        const endTime = generateEndDate({
          startTime: start_time,
          startDate: new Date(start_date),
          endTime: end_time,
        });

        return {
          start_time: formatDateToUTC(startTime, timezone),
          end_time: formatDateToUTC(endTime, timezone),
          dates: [start_date],
          repeat_days: null,
          repeat_start_date: null,
          repeat_end_date: null,
          name: '',
          staffing_positions: staffing_positions.map(
            ({
              position_id,
              hourly_charge,
              apparel_footwear_id,
              apparel_upper_id,
              apparel_lower_id,
              apparel_style_id,
              instructions,
              requisites,
              apparel_description,
            }) => {
              return {
                position_id: +position_id,
                open_shift: false,
                open_shift_staff_number: 0,
                hourly_charge: +hourly_charge,
                apparel_footwear_id: apparel_description
                  ? null
                  : Number(apparel_footwear_id),
                apparel_upper_id: apparel_description
                  ? null
                  : Number(apparel_upper_id),
                apparel_lower_id: apparel_description
                  ? null
                  : Number(apparel_lower_id),
                apparel_style_id: apparel_description
                  ? null
                  : Number(apparel_style_id),
                apparel_description: apparel_description || null,
                apparel_from_description: !!apparel_description,
                instructions,
                requisites,
                member_ids: [member_id],
              };
            },
          ),
        };
      },
    ),
  };

  return payload;
}

export function createStaffingRequestPayload({
  selected_location,
  on_site_contacts,
  outlet_managers,
  outlet_id,
  shift_location_type,
  shift_type,
  parking_type,
  location_instructions,
  save_template,
  template_name,
  schedule,
  timezone,
  status,
  break_from_outlet,
  break_after_work_period_in_minutes,
  break_duration_in_minutes,
}: {
  selected_location: google.maps.places.Place | null;
  on_site_contacts: string[];
  outlet_managers: IOutletManager[];
  outlet_id: number;
  shift_type: string;
  shift_location_type: string;
  parking_type: string;
  location_instructions: string;
  save_template: boolean;
  template_name: string;
  schedule: Schedule[];
  timezone: string;
  status: string;
  break_from_outlet: string;
  break_after_work_period_in_minutes: number | null;
  break_duration_in_minutes: number | null;
}) {
  const addressDetails = getAddressDetails(
    selected_location?.addressComponents || [],
  );
  const addressGeometry = getAddressGeometry(selected_location?.location);

  const managerIds = new Set(
    on_site_contacts.map((managerId) => managerId) || [],
  );

  const selectedManagersData = outlet_managers.filter((item) =>
    managerIds.has(String(item.manager.id)),
  );

  const primary_contact_id = selectedManagersData.find(
    (selectedManager) =>
      selectedManager.outlet_manager.contact_type === MANAGER_TYPES.MAIN,
  )?.outlet_manager?.manager_id as number;

  const secondary_contact_id =
    selectedManagersData.find(
      (selectedManager) =>
        selectedManager.outlet_manager.contact_type !== MANAGER_TYPES.MAIN,
    )?.outlet_manager?.manager_id ?? null;

  const breakType =
    shift_type === SHIFT_TYPE.TRAINING
      ? BREAK_TYPE.NO_BREAK
      : break_from_outlet;

  const isFixedBreakInOutlet = break_from_outlet === BREAK_TYPE.FIXED;

  const payload: ICreateStaffingRequestPayload = {
    outlet_id,
    shift_type,
    break_type: breakType,
    break_after_work_period_in_minutes: isFixedBreakInOutlet
      ? break_after_work_period_in_minutes
      : null,
    break_duration_in_minutes: isFixedBreakInOutlet
      ? break_duration_in_minutes
      : null,
    location_type: shift_location_type,
    type: STAFFING_REQUEST_TYPE.COMPOSED,
    status,
    country: addressDetails.country,
    state:
      addressDetails.administrative_area_level_1 ||
      addressDetails.administrative_area_level_2 ||
      addressDetails.sublocality_level_1,
    city: addressDetails.locality,
    zip: addressDetails.postal_code,
    street: addressDetails.route,
    street_number: addressDetails.street_number,
    latitude: addressGeometry.lat,
    longitude: addressGeometry.lng,
    parking_type,
    location_instructions,
    primary_contact_id,
    secondary_contact_id,
    save_template,
    name: template_name || null,
    timezone,
    staffing_schedules: schedule.map(
      ({
        start_date,
        repeat_end_date,
        repeat_days,
        dates,
        start_time,
        end_time,
        is_repeating,
        staffing_positions,
        name,
      }) => {
        const startTime = generateStartDate(
          (is_repeating ? start_date : dates[0]) as Date,
          start_time,
        );
        const endTime = generateEndDate({
          startTime: start_time,
          startDate: (is_repeating ? start_date : dates[0]) as Date,
          endTime: end_time,
        });

        return {
          start_time: formatDateToUTC(startTime, timezone),
          end_time: formatDateToUTC(endTime, timezone),
          dates: is_repeating
            ? null
            : dates.map((date) => formatDateToString({ date, timezone })),
          repeat_days: is_repeating ? repeat_days.toSorted() : null,
          repeat_start_date: is_repeating
            ? formatDateToString({ date: startTime, timezone })
            : null,
          repeat_end_date: is_repeating
            ? formatDateToString({ date: repeat_end_date as Date, timezone })
            : null,
          name,
          staffing_positions: staffing_positions.map(
            ({
              position_id,
              open_shift_staff_number,
              hourly_charge,
              apparel_footwear_id,
              apparel_style_id,
              apparel_upper_id,
              apparel_lower_id,
              instructions,
              requisites,
              selected_staff_details,
              apparel_description,
            }) => {
              const memberIds = selected_staff_details.map((staff) => staff.id);

              const isOpenShift = +open_shift_staff_number > 0;

              return {
                position_id: +position_id,
                open_shift: isOpenShift,
                open_shift_staff_number: isOpenShift
                  ? +open_shift_staff_number
                  : 0,
                hourly_charge: +hourly_charge,
                apparel_footwear_id: apparel_description
                  ? null
                  : Number(apparel_footwear_id),
                apparel_upper_id: apparel_description
                  ? null
                  : Number(apparel_upper_id),
                apparel_lower_id: apparel_description
                  ? null
                  : Number(apparel_lower_id),
                apparel_style_id: apparel_description
                  ? null
                  : Number(apparel_style_id),
                apparel_description: apparel_description || null,
                apparel_from_description: !!apparel_description,
                instructions,
                requisites,
                member_ids: memberIds,
              };
            },
          ),
        };
      },
    ),
  };

  return payload;
}

export function createOpenShiftPayload({
  selected_location,
  on_site_contacts,
  outlet_managers,
  outlet_id,
  shift_location_type,
  shift_type,
  parking_type,
  location_instructions,
  schedule,
  start_date,
  timezone,
  status,
  break_from_outlet,
  break_after_work_period_in_minutes,
  break_duration_in_minutes,
  number_of_open_shifts,
}: {
  selected_location: google.maps.places.Place | null;
  on_site_contacts: string[];
  outlet_managers: IOutletManager[];
  outlet_id: number;
  shift_type: string;
  shift_location_type: string;
  parking_type: string;
  location_instructions: string;
  schedule: OpenShiftSchedule[];
  start_date: string;
  timezone: string;
  status: string;
  break_from_outlet: string;
  break_after_work_period_in_minutes: number | null;
  break_duration_in_minutes: number | null;
  number_of_open_shifts: string;
}) {
  const addressDetails = getAddressDetails(
    selected_location?.addressComponents || [],
  );
  const addressGeometry = getAddressGeometry(selected_location?.location);

  const managerIds = new Set(
    on_site_contacts.map((managerId) => managerId) || [],
  );

  const selectedManagersData = outlet_managers.filter((item) =>
    managerIds.has(String(item.manager.id)),
  );

  const primary_contact_id = selectedManagersData.find(
    (selectedManager) =>
      selectedManager.outlet_manager.contact_type === MANAGER_TYPES.MAIN,
  )?.outlet_manager?.manager_id as number;

  const secondary_contact_id =
    selectedManagersData.find(
      (selectedManager) =>
        selectedManager.outlet_manager.contact_type !== MANAGER_TYPES.MAIN,
    )?.outlet_manager?.manager_id ?? null;

  const breakType =
    shift_type === SHIFT_TYPE.TRAINING
      ? BREAK_TYPE.NO_BREAK
      : break_from_outlet;

  const isFixedBreakInOutlet = break_from_outlet === BREAK_TYPE.FIXED;

  const payload: ICreateStaffingRequestPayload = {
    outlet_id,
    shift_type,
    break_type: breakType,
    break_after_work_period_in_minutes: isFixedBreakInOutlet
      ? break_after_work_period_in_minutes
      : null,
    break_duration_in_minutes: isFixedBreakInOutlet
      ? break_duration_in_minutes
      : null,
    location_type: shift_location_type,
    type: STAFFING_REQUEST_TYPE.COMPOSED,
    status,
    state:
      addressDetails.administrative_area_level_1 ||
      addressDetails.administrative_area_level_2 ||
      addressDetails.sublocality_level_1,
    country: addressDetails.country,
    city: addressDetails.locality,
    zip: addressDetails.postal_code,
    street: addressDetails.route,
    street_number: addressDetails.street_number,
    latitude: addressGeometry.lat,
    longitude: addressGeometry.lng,
    parking_type,
    location_instructions,
    primary_contact_id,
    secondary_contact_id,
    save_template: false,
    name: null,
    timezone,
    staffing_schedules: schedule.map(
      ({ start_time, end_time, staffing_positions }) => {
        const startTime = generateStartDate(new Date(start_date), start_time);
        const endTime = generateEndDate({
          startTime: start_time,
          startDate: new Date(start_date),
          endTime: end_time,
        });

        return {
          start_time: formatDateToUTC(startTime, timezone),
          end_time: formatDateToUTC(endTime, timezone),
          dates: [start_date],
          repeat_days: null,
          repeat_start_date: null,
          repeat_end_date: null,
          name: '',
          staffing_positions: staffing_positions.map(
            ({
              position_id,
              hourly_charge,
              apparel_footwear_id,
              apparel_style_id,
              apparel_upper_id,
              apparel_lower_id,
              instructions,
              requisites,
              apparel_description,
            }) => {
              return {
                position_id: +position_id,
                open_shift: true,
                open_shift_staff_number: +number_of_open_shifts,
                hourly_charge: +hourly_charge,
                apparel_footwear_id: apparel_description
                  ? null
                  : Number(apparel_footwear_id),
                apparel_upper_id: apparel_description
                  ? null
                  : Number(apparel_upper_id),
                apparel_lower_id: apparel_description
                  ? null
                  : Number(apparel_lower_id),
                apparel_style_id: apparel_description
                  ? null
                  : Number(apparel_style_id),
                apparel_description: apparel_description || null,
                apparel_from_description: !!apparel_description,
                instructions,
                requisites,
                member_ids: [],
              };
            },
          ),
        };
      },
    ),
  };

  return payload;
}
