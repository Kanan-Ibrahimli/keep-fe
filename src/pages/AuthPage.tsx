import { Box, Grid, Stack, Tab, Tabs, Typography } from '@mui/material';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Logo } from '../components/Logo';
import { AuthContent } from '../components/auth/AuthContent';
import { AuthLink } from '../components/auth/AuthLink';

type AuthTab = 'login' | 'register';

const TABS = [
  { id: 0, value: 'login', label: 'Sign in' },
  { id: 1, value: 'register', label: 'Create Account' },
];

function getActiveTab(pathname: string): AuthTab {
  const segment = pathname.split('/auth/')[1];
  return segment === 'register' ? 'register' : 'login';
}

const AuthPage = () => {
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
          <Logo />
        </Stack>

        <AuthContent />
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
            <Tabs value={activeTab} onChange={handleTabChange}>
              {TABS.map(({ id, value, label }) => (
                <Tab key={id} value={value} label={label} />
              ))}
            </Tabs>
          </Box>

          <Outlet />

          <AuthLink />
        </Stack>
      </Grid>
    </Grid>
  );
};

export default AuthPage;
