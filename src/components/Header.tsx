import type { FC } from 'react';
import { AppBar, Container, Toolbar, Typography } from '@mui/material';

import { ThemeToggleButton } from './Button/ThemeToggleButton';

export const Header: FC = () => {
  return (
    <AppBar position="static">
      <Container maxWidth="lg">
        <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            KEEP-FE
          </Typography>
          <ThemeToggleButton />
        </Toolbar>
      </Container>
    </AppBar>
  );
};
