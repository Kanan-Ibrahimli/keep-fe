import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { loginSchema, type LoginFormValues } from '../../schemas/authSchema';
import { loginRequest, type AuthResponse } from '../../lib/auth';
import { setAuth } from '../../redux/authSlice';

import { Alert, Button, Divider, Stack, Typography } from '@mui/material';
import { PROVIDERS } from '../../constants/providers';
import { SocialButton } from '../buttons/SocialButton';
import { FormTextField } from './FormTextField';
import { PasswordToggle } from './PasswordToggle';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import LockOutlineIcon from '@mui/icons-material/LockOutline';
import { CheckboxFormField } from './CheckboxFormField';
import { ROUTES } from '../../constants/routes';
import { getApiErrorMessage } from '../../lib/parseApiError';
import { setUserToken } from '../../lib/cookieService';

const FIELDS = [
  {
    name: 'email',
    label: 'Email Address',
    placeholder: 'name@example.com',
    type: 'text',
    startIcon: <MailOutlineIcon />,
  },
  {
    name: 'password',
    label: 'Password',
    placeholder: '••••••••',
    type: 'password',
    startIcon: <LockOutlineIcon />,
  },
] as const;

const LoginForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const { control, handleSubmit } = useForm<LoginFormValues>({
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
    onSuccess: (res: AuthResponse) => {
      const token = res.data.token;
      const user = res.data.user;

      if (token) {
        setUserToken(token);

        dispatch(setAuth({ token, user }));

        navigate(ROUTES.DASHBOARD);
      }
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
        {FIELDS.map((f) => {
          const isPassword = f.name === 'password';
          return (
            <FormTextField
              key={f.name}
              name={f.name}
              control={control}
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

        <CheckboxFormField
          name="remember"
          control={control}
          label="Keep me signed in for 30 days"
        />

        <Button
          type="submit"
          variant="contained"
          fullWidth
          size="large"
          disabled={isPending}
        >
          Sign in
        </Button>

        {isError && <Alert severity="error">{getApiErrorMessage(error)}</Alert>}
      </Stack>
    </Stack>
  );
};

export default LoginForm;
