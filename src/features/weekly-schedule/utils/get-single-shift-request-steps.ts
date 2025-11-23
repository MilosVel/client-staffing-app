export type SingleShiftStaffingRequestStep =
  | 'TEMPLATE_PICK'
  | 'EVENT_SITE'
  | 'SCHEDULE'
  | 'CONFIRMATION';

type SingleShiftStaffingRequestSteps = {
  [key in SingleShiftStaffingRequestStep]?: number;
};

export function getSingleShiftRequestSteps(isTemplate: boolean) {
  const steps = isTemplate
    ? ['TEMPLATE_PICK', 'EVENT_SITE', 'SCHEDULE', 'CONFIRMATION']
    : ['EVENT_SITE', 'SCHEDULE', 'CONFIRMATION'];

  return steps.reduce<SingleShiftStaffingRequestSteps>((acc, step, index) => {
    acc[step as SingleShiftStaffingRequestStep] = index + 1;
    return acc;
  }, {});
}
