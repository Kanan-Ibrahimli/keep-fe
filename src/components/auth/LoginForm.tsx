import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';

import { loginSchema, type LoginFormValues } from '../../schemas/authSchema';
import { loginRequest } from '../../lib/auth';
import { setToken } from '../../redux/authSlice';

import { Alert, Button, Divider, Stack, Typography } from '@mui/material';
import { PROVIDERS } from '../../constants/providers';
import { SocialButton } from '../buttons/SocialButton';
import { RememberMeField } from './RememberMeField';
import { FIELDS } from '../../constants/fields';
import { FormField } from './FormField';
import { PasswordToggle } from './PasswordToggle';

const LoginForm = () => {
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    defaultValues: {
      email: '',
      password: '',
      remember: false,
    },
    resolver: zodResolver(loginSchema),
  });

  const {
    mutate: login,
    isPending,
    isError,
    error,
  } = useMutation({
    mutationFn: loginRequest,
    onSuccess: (data) => {
      console.log('Success', data);
      dispatch(setToken(data.token));
    },
    onError: (error) => {
      console.error('Error', error);
    },
  });

  const onSubmit = (data: LoginFormValues) => {
    login(data);
  };

  return (
    <Stack spacing={2.5} sx={{ mt: 3 }}>
      <Stack spacing={2}>
        {PROVIDERS.map(({ key, icon, label }) => (
          <SocialButton key={key} icon={icon} label={label} />
        ))}
      </Stack>

      <Divider>
        <Typography
          variant="caption"
          sx={{ color: 'text.secondary', fontWeight: 500 }}
        >
          OR CONTINUE WITH EMAIL
        </Typography>
      </Divider>

      <Stack
        component="form"
        spacing={2.5}
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        {isError && <Alert severity="error">{error?.message}</Alert>}

        {FIELDS.map((f) => {
          const isPassword = f.name === 'password';
          return (
            <FormField
              key={f.name}
              name={f.name}
              control={control}
              errors={errors}
              label={f.label}
              placeholder={f.placeholder}
              type={isPassword ? (showPassword ? 'text' : 'password') : f.type}
              labelRight={f.name === 'password' ? 'Forgot?' : null}
              startIcon={f.startIcon}
              endAdornment={
                isPassword ? (
                  <PasswordToggle
                    visible={showPassword}
                    onToggle={() => setShowPassword((p) => !p)}
                  />
                ) : null
              }
            />
          );
        })}

        <RememberMeField control={control} />

        <Button
          type="submit"
          variant="contained"
          fullWidth
          size="large"
          disabled={isPending}
        >
          Sign in
        </Button>
      </Stack>
    </Stack>
  );
};

export default LoginForm;
