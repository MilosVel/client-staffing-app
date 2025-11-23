import type { IMemberPendingRequest } from '@/api/clients/dto/member-dto';
import { REQUEST_TYPE } from '@/shared/constants';

export const getNotificationMessage = (notification: IMemberPendingRequest) => {
  const memberName = `${notification.member.first_name} ${notification.member.last_name}`;
  switch (notification.type) {
    case REQUEST_TYPE.UNUSED_BREAK:
      return `${memberName} has an unused break request`;
    default:
      return `${memberName} has a new ${notification.type.replaceAll('_', ' ').toLowerCase()} request`;
  }
};
