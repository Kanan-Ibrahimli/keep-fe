import { Controller, type Control } from 'react-hook-form';
import { Checkbox, FormControlLabel, Typography } from '@mui/material';
import type { LoginFormValues } from '../../schemas/authSchema';

export const RememberMeField = ({
  control,
}: {
  control: Control<LoginFormValues>;
}) => {
  return (
    <Controller
      name="remember"
      control={control}
      render={({ field }) => (
        <FormControlLabel
          control={
            <Checkbox
              size="small"
              checked={!!field.value}
              onChange={(_, v) => field.onChange(v)}
            />
          }
          label={
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Keep me signed in for 30 days
            </Typography>
          }
        />
      )}
    />
  );
};
