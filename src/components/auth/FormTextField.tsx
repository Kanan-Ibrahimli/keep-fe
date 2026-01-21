import { Controller } from 'react-hook-form';
import { InputAdornment, Stack, TextField, Typography } from '@mui/material';

import type { ReactNode } from 'react';
import type { Control, FieldValues, Path } from 'react-hook-form';

interface FormTextFieldProps<TFormValues extends FieldValues> {
  name: Path<TFormValues>;
  control: Control<TFormValues>;
  label: string;
  placeholder: string;
  type: string;
  startIcon?: ReactNode;
  endAdornment?: ReactNode;
  labelRight?: ReactNode;
}

export const FormTextField= <TFormValues extends FieldValues>({
  name,
  control,
  label,
  placeholder,
  type,
  startIcon,
  endAdornment,
  labelRight,
}: FormTextFieldProps<TFormValues>) => {
  
  return (
    <Stack spacing={1}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {label}
        </Typography>
        <Typography
          variant="caption"
          sx={{ color: 'primary.main', cursor: 'pointer', fontWeight: 600 }}
        >
          {labelRight}
        </Typography>
      </Stack>

      <Controller
        name={name}
        control={control}
        render={({ field, fieldState }) => (
          <TextField
            {...field}
            fullWidth
            placeholder={placeholder}
            type={type}
            error={!!fieldState.error}
            helperText={fieldState.error?.message}
            slotProps={{
              input: {
                startAdornment: startIcon ? (
                  <InputAdornment position="start">{startIcon}</InputAdornment>
                ) : null,
                endAdornment: endAdornment ? endAdornment : null,
              },
            }}
          />
        )}
      />
    </Stack>
  );
};
