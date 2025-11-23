import { Controller, useFormContext } from 'react-hook-form';

import { Input, Label } from '@/components/ui/form';
import { Switch } from '@/components/ui/switch/switch';
import type { TemplateCreateSchema } from '@/features/staffing-request/schema';
import { StaffingRequestCard } from '@/shared/components/staffing-request/staffing-request-card';

export function TemplateCreate() {
  const {
    register,
    control,
    clearErrors,
    formState: { errors },
    watch,
    setValue,
  } = useFormContext<TemplateCreateSchema>();

  const isCreateTemplateEnabled = watch('save_template');

  return (
    <StaffingRequestCard>
      <div className="flex flex-col">
        <div className="flex flex-col gap-y-2">
          <p className="font-lexend">
            Save this staffing request as a template for future use
          </p>
          <p className="text-muted-foreground">
            You can save template of this staffing request, so you can quickly
            book next time
          </p>
          <Input
            placeholder="Enter template name"
            registration={register('template_name')}
            className="w-full"
            disabled={!isCreateTemplateEnabled}
            error={errors?.template_name}
          />
        </div>

        <Controller
          control={control}
          name="save_template"
          render={({ field }) => (
            <div className="items-center flex gap-x-2 mt-4 justify-end">
              <Label htmlFor="Save as template">Save as template</Label>
              <Switch
                id="save_template"
                checked={field.value}
                onCheckedChange={(checked) => {
                  field.onChange(checked);
                  if (!checked) {
                    setValue('template_name', '');
                    clearErrors();
                  }
                }}
                className=""
              />
            </div>
          )}
        />
      </div>
    </StaffingRequestCard>
  );
}
