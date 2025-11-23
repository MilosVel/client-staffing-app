import { REQUEST_TYPE } from '@/shared/constants';
import { convertUppercaseToCapitalize } from '@/utils/common';

export const getNotificationTitle = (type: string) => {
  switch (type) {
    case REQUEST_TYPE.UNUSED_BREAK:
      return 'Unused break confirmation';
    default:
      return convertUppercaseToCapitalize(type.replaceAll('_', ' '));
  }
};
