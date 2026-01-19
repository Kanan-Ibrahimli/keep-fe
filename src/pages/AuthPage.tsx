import { Box, Grid, Stack, Tab, Tabs, Typography, Link } from '@mui/material';
import EditNoteIcon from '@mui/icons-material/EditNote';
import AccountCircleRoundedIcon from '@mui/icons-material/AccountCircleRounded';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import type { FC } from 'react';

type AuthTab = 'login' | 'register';

function getActiveTab(pathname: string): AuthTab {
  const segment = pathname.split('/auth/')[1];
  return segment === 'register' ? 'register' : 'login';
}

const AuthPage: FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const activeTab = getActiveTab(pathname);

  const handleTabChange = (_: React.SyntheticEvent, nextTab: AuthTab) => {
    navigate(nextTab);
  };
  return (
    <Grid container sx={{ minHeight: '100vh' }}>
      <Grid
        size={{ xs: 0, md: 6 }}
        sx={{
          display: { xs: 'none', md: 'flex' },
          flexDirection: 'column',
          justifyContent: 'space-between',
          p: 6,
          backgroundColor: '#004d40',
          color: 'white',
        }}
      >
        <Stack direction="row" spacing={1} alignItems="center">
          <EditNoteIcon />
          <Typography variant="h5" fontWeight={'bold'}>
            MindKeep
          </Typography>
        </Stack>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Typography variant="h2" fontWeight={'bold'}>
            {' '}
            Capture your thoughts. Organize your life.
          </Typography>
          <Typography color="primary" fontSize={20} maxWidth={600}>
            {' '}
            Join 2M+ users who trust MindKeep for their daily notes, project
            planning and creative sparks.
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 3 }}>
          <AccountCircleRoundedIcon />
          <Typography variant="body2" sx={{ opacity: 0.5 }}>
            Organizing productivity since 2024
          </Typography>
        </Box>
      </Grid>

      <Grid
        size={{ xs: 12, md: 6 }}
        sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
      >
        <Stack sx={{ width: '100%', maxWidth: 400 }}>
          <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
            Welcome back
          </Typography>
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs
              value={activeTab}
              onChange={handleTabChange}
              aria-label="basic tabs example"
            >
              <Tab value="login" label="Sign in " />
              <Tab value="register" label="Create Account" />
            </Tabs>
          </Box>

          <Outlet />

          <Typography
            variant="caption"
            sx={{ color: 'text.secondary', textAlign: 'center', mt: 3 }}
          >
            By clicking continue, you agree to our{' '}
            <Link
              href="/terms"
              sx={{
                color: 'text.primary',
                fontWeight: 'bold',
                cursor: 'pointer',
              }}
            >
              {' '}
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link
              href="/privacy"
              sx={{
                color: 'text.primary',
                fontWeight: 'bold',
                cursor: 'pointer',
              }}
            >
              Privacy Policy
            </Link>
            .
          </Typography>
        </Stack>
      </Grid>
    </Grid>
  );
};

export default AuthPage;
