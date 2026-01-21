import { Controller } from 'react-hook-form';
import { Checkbox, FormControlLabel, Typography } from '@mui/material';

import type { Control, FieldValues, Path } from 'react-hook-form';

interface CheckboxFormFieldProps<TFormValues extends FieldValues> {
  name: Path<TFormValues>;
  control: Control<TFormValues>;
  label: string;
}

export const CheckboxFormField = <TFormValues extends FieldValues>({
  name,
  control,
  label,
}: CheckboxFormFieldProps<TFormValues>) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <FormControlLabel
          control={
            <Checkbox
              size="small"
              checked={!!field.value}
              onChange={(_, checked) => field.onChange(checked)}
            />
          }
          label={
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {label}
            </Typography>
          }
        />
      )}
    />
  );
};
