import { useMemo } from 'react';

import {
  useGetContactTypes,
  useGetRoles,
} from '@/features/outlets/api/queries';
import {
  convertUppercaseToCapitalize,
  createSelectOption,
} from '@/utils/common';

export function useOutletSelectOptions() {
  const { data: rolesList } = useGetRoles();
  const { data: contactTypesList } = useGetContactTypes();

  const contactTypes = useMemo(() => {
    return createSelectOption(contactTypesList, (contact_type) => ({
      label: convertUppercaseToCapitalize(contact_type.name),
      value: contact_type.id,
    }));
  }, [contactTypesList]);

  const roles = useMemo(() => {
    return createSelectOption(rolesList, (role) => ({
      label: convertUppercaseToCapitalize(role.name),
      value: role.name,
    }));
  }, [rolesList]);

  return {
    roles,
    contactTypes,
  };
}
