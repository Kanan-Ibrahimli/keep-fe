  import { useState } from 'react';
  import { useForm } from 'react-hook-form';
  import { zodResolver } from '@hookform/resolvers/zod';
  import { useMutation } from '@tanstack/react-query';
  import { useDispatch } from 'react-redux';
  import { useNavigate } from 'react-router-dom';

  import {
    registerSchema,
    type RegisterFormValues,
  } from '../../schemas/authSchema';
  import { setAuth } from '../../redux/authSlice';

  import { Alert, Button, Divider, Stack, Typography, Link } from '@mui/material';

  import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
  import MailOutlineIcon from '@mui/icons-material/MailOutline';
  import LockOutlineIcon from '@mui/icons-material/LockOutline';

  import { PROVIDERS } from '../../constants/providers';
  import { SocialButton } from '../buttons/SocialButton';
  import { FormTextField } from './FormTextField';
  import { PasswordToggle } from './PasswordToggle';
  import { registerRequest, type AuthResponse } from '../../lib/auth';
  import { ROUTES } from '../../constants/routes';
  import { getApiErrorMessage } from '../../lib/parseApiError';

  const FIELDS = [
    {
      name: 'name',
      label: 'Full Name',
      placeholder: 'John Doe',
      type: 'text',
      startIcon: <PersonOutlineIcon />,
    },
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
    {
      name: 'confirmPassword',
      label: 'Confirm Password',
      placeholder: '••••••••',
      type: 'password',
      startIcon: <LockOutlineIcon />,
    },
  ] as const;

  export default function RegisterForm() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const { control, handleSubmit } = useForm<RegisterFormValues>({
      defaultValues: {
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
      },
      resolver: zodResolver(registerSchema),
    });

    const {
      mutate: register,
      isPending,
      isError,
      error,
    } = useMutation({
      mutationFn: registerRequest,
      onSuccess: (res: AuthResponse) => {
        const accessToken = res.data.accessToken;
        const user = res.data.user;

        if (accessToken) {
          dispatch(setAuth({ token: accessToken, user }));
          navigate(ROUTES.DASHBOARD);
        }
      },
    });

    const onSubmit = (data: RegisterFormValues) => {
      register(data);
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
            const isConfirm = f.name === 'confirmPassword';

            const visible = isPassword
              ? showPassword
              : isConfirm
                ? showConfirmPassword
                : false;

            const type =
              isPassword || isConfirm ? (visible ? 'text' : 'password') : f.type;

            const endAdornment = isPassword ? (
              <PasswordToggle
                visible={showPassword}
                onToggle={() => setShowPassword((p) => !p)}
              />
            ) : isConfirm ? (
              <PasswordToggle
                visible={showConfirmPassword}
                onToggle={() => setShowConfirmPassword((p) => !p)}
              />
            ) : null;

            return (
              <FormTextField
                key={f.name}
                name={f.name}
                control={control}
                label={f.label}
                placeholder={f.placeholder}
                type={type}
                startIcon={f.startIcon}
                endAdornment={endAdornment}
              />
            );
          })}

          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            disabled={isPending}
          >
            Create account
          </Button>

          <Typography
            variant="caption"
            sx={{ color: 'text.secondary', textAlign: 'center' }}
          >
            Already have an account?{' '}
            <Link
              href="/auth/login"
              sx={{ fontWeight: 700, color: 'text.primary', p: 1 }}
            >
              Sign in
            </Link>
            {isError && (
              <Alert severity="error">{getApiErrorMessage(error)}</Alert>
            )}
          </Typography>
        </Stack>
      </Stack>
    );
  }
