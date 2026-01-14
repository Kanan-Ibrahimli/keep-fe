import { Outlet } from 'react-router-dom';
import { Container, Stack } from '@mui/material';

import { Header } from './Header';
import { Footer } from './Footer';

function Layout() {
  return (
    <Stack
      sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <Header />

      <Container component="main" sx={{ flex: 1, py: 4 }} maxWidth="lg">
        <Outlet />
      </Container>

      <Footer />
    </Stack>
  );
}

export default Layout;
