import { useState, type FC } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';

import { loginSchema, type LoginFormValues } from '../schemas/authSchema';
import { loginRequest } from '../lib/auth';
import { setToken } from '../redux/authSlice';

import {
  Alert,
  Button,
  Checkbox,
  Divider,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import LockOutlineIcon from '@mui/icons-material/LockOutline';
import GoogleIcon from '@mui/icons-material/Google';
import GitHubIcon from '@mui/icons-material/GitHub';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';

const LoginForm: FC = () => {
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

  const toggleShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <Stack spacing={2.5} sx={{ mt: 3 }}>
      <Stack spacing={2}>
        <Button
          fullWidth
          variant="outlined"
          startIcon={<GoogleIcon />}
          sx={{ color: 'text.primary', borderColor: 'divider' }}
        >
          Continue with Google
        </Button>
        <Button
          fullWidth
          variant="outlined"
          startIcon={<GitHubIcon />}
          sx={{ color: 'text.primary', borderColor: 'divider' }}
        >
          Continue with GitHub
        </Button>
      </Stack>
      <Divider>
        <Typography
          variant="caption"
          sx={{ color: 'text.secondary', fontWeight: 500 }}
        >
          OR CONTINUE WITH EMAIL
        </Typography>
      </Divider>
      <Stack component="form" spacing={2.5} onSubmit={handleSubmit(onSubmit)}>
        {isError && <Alert severity="error">{error?.message}</Alert>}

        <Stack spacing={1}>
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            Email Address
          </Typography>
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                error={!!errors.email}
                helperText={errors.email?.message}
                fullWidth
                placeholder="name@example.com"
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <MailOutlineIcon fontSize="small" />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            )}
          />
        </Stack>

        <Stack
          direction={'row'}
          justifyContent={'space-between'}
          alignItems={'center'}
        >
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            Password
          </Typography>
          <Typography
            variant="caption"
            sx={{ color: 'primary.main', cursor: 'pointer', fontWeight: 600 }}
          >
            Forgot?
          </Typography>
        </Stack>
        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              error={!!errors.password}
              helperText={errors.password?.message}
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlineIcon fontSize="small" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={toggleShowPassword} edge="end">
                        {showPassword ? (
                          <VisibilityOffIcon fontSize="small" />
                        ) : (
                          <VisibilityIcon fontSize="small" />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />
          )}
        />
        <Controller
          name="remember"
          control={control}
          render={({ field }) => (
            <FormControlLabel
              control={<Checkbox size="small" {...field} />}
              label={
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {' '}
                  Keep me signed in for 30 days
                </Typography>
              }
            />
          )}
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
      </Stack>
    </Stack>
  );
};

export default LoginForm;
