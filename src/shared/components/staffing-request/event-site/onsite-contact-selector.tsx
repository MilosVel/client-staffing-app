import { useMemo } from 'react';
import { type FieldError, useFormContext } from 'react-hook-form';

import placeholder from '@/assets/placeholder.png';
import { Avatar } from '@/components/ui/avatar';
import { Select } from '@/components/ui/form/select';
import { useGetOutletManagers } from '@/features/staffing-request/api/queries';
import type { Schedules } from '@/features/staffing-request/schema';
import type { SelectOption } from '@/types';
import {
  convertUppercaseToCapitalize,
  createSelectOption,
} from '@/utils/common';
import { removeLeadingOneFromPhone } from '@/utils/format-phone';

export function OnsiteContactSelector() {
  const { data = [], isLoading } = useGetOutletManagers();

  const {
    control,
    formState: { errors },
  } = useFormContext<Schedules>();

  const onSiteContacts = useMemo(() => {
    return createSelectOption(data, (contact) => ({
      label: contact.manager.full_name,
      value: String(contact.manager.id),
      data: {
        image: contact.manager.photo_url || placeholder,
        phone: removeLeadingOneFromPhone(contact.manager.phone_number),
        contact_type: contact.outlet_manager.contact_type,
      },
    }));
  }, [data]);

  return (
    <Select
      isMulti
      name="on_site_contacts"
      control={control}
      placeholder="Select onsite contact(s)"
      options={onSiteContacts}
      isLoading={isLoading}
      label="Onsite contact(s)"
      error={errors.on_site_contacts as FieldError}
      className="py-[11px]"
      formatOptionLabel={(contact) => {
        const contactToSelect = contact as SelectOption;

        return (
          <div className="flex items-center gap-x-3">
            <Avatar
              photo={contactToSelect.data?.image || ''}
              alt="onsite-contact-photo"
            />
            <div className="flex items-center gap-x-1">
              <span>{contactToSelect.label}</span>
              <span>-</span>
              <span className="text-muted-foreground dark:text-muted-foreground">
                {contactToSelect.data?.phone}
              </span>
              <span>-</span>
              <span>
                {convertUppercaseToCapitalize(
                  contactToSelect.data?.contact_type || '',
                )}
              </span>
            </div>
          </div>
        );
      }}
    />
  );
}
