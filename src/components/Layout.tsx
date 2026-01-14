import { Outlet } from 'react-router-dom';

import { Header } from './Header';
import { Footer } from './Footer';
import { Container, Stack } from '@mui/system';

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
