import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, type LoginFormValues } from '../schemas/authSchema';
import { useMutation } from '@tanstack/react-query';
import {
  Box,
  Button,
  Checkbox,
  Divider,
  FormControlLabel,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import LockOutlineIcon from '@mui/icons-material/LockOutline';
import GoogleIcon from '@mui/icons-material/Google';
import GitHubIcon from '@mui/icons-material/GitHub';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';

const LoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async (data: LoginFormValues) => {
      console.log('request to API', data);

      return new Promise((resolve) =>
        setTimeout(() => resolve({ token: '123' }), 2000)
      );
    },
    onSuccess: (data) => {
      console.log('Success', data);
    },
    onError: (error) => {
      console.error('Error', error);
    },
  });

  const onSubmit = (data: LoginFormValues) => {
    mutate(data);
  };
  return (
    <Stack
      spacing={2.5}
      component="form"
      sx={{ mt: 3 }}
      onSubmit={handleSubmit(onSubmit)}
    >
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
      <Stack spacing={1}>
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          Email Address
        </Typography>
        <TextField
          {...register('email')}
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
      </Stack>
      <Stack spacing={1}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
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
        </Box>
      </Stack>
      <TextField
        {...register('password')}
        error={!!errors.password}
        helperText={errors.password?.message}
        label="Password"
        type="password"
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
                <VisibilityOffIcon fontSize="small" />
              </InputAdornment>
            ),
          },
        }}
      />
      <FormControlLabel
        control={<Checkbox size="small" />}
        label={
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {' '}
            Keep me signed in for 30 days
          </Typography>
        }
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
  );
};

export default LoginForm;
