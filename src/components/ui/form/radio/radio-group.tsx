import {
  Controller,
  type Control,
  type FieldError,
  type FieldValues,
  type Path,
} from 'react-hook-form';

import { FieldWrapper } from '@/components/ui/form/field-wrapper';
import { Label } from '@/components/ui/form/label';
import {
  RadioGroup,
  RadioGroupItem,
} from '@/components/ui/form/radio/radio-group-items';

type RadioGroupComponentProps<T extends FieldValues, K extends FieldValues> = {
  options: T[];
  name: string;
  error?: FieldError | undefined;
  control: Control<K>;
  label?: string;
};

export function RadioGroupComponent<
  T extends FieldValues,
  K extends FieldValues,
>({ options, name, error, control, label }: RadioGroupComponentProps<T, K>) {
  return (
    <div className="flex w-fit flex-col gap-2">
      <Controller
        control={control}
        name={name as Path<K>}
        render={({ field }) => {
          return (
            <FieldWrapper
              label={label}
              error={error}
              customLabel
              className="font-inter"
            >
              <RadioGroup
                className="flex gap-x-8"
                defaultValue={field.value}
                onValueChange={field.onChange}
                {...field}
              >
                {options.map((option) => (
                  <div
                    className="flex w-fit items-center space-x-2"
                    key={option.label}
                  >
                    <RadioGroupItem
                      value={option.value}
                      id={`${name}-${option.value}`}
                      className="font-inter"
                    />
                    <Label htmlFor={`${name}-${option.value}`}>
                      {option.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </FieldWrapper>
          );
        }}
      />
    </div>
  );
}
