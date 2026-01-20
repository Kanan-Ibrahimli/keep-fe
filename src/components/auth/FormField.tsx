import { Controller } from 'react-hook-form';
import { InputAdornment, Stack, TextField, Typography } from '@mui/material';
import type { IFormField } from '../../types/Form';

export const FormField = ({
  name,
  control,
  errors,
  label,
  placeholder,
  type,
  startIcon,
  endAdornment,
  labelRight,
}: IFormField) => {
  const Icon = startIcon;
  const fieldError = errors[name]?.message;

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
        render={({ field }) => (
          <TextField
            {...field}
            fullWidth
            placeholder={placeholder}
            type={type}
            error={!!fieldError}
            helperText={fieldError}
            slotProps={{
              input: {
                startAdornment: startIcon ? (
                  <InputAdornment position="start">
                    <Icon fontSize="small" />
                  </InputAdornment>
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
