import type { FC } from 'react';
import { Typography, Container } from '@mui/material';

export const Footer: FC= () => {
  return (
    <Container
      component="footer"
      maxWidth="lg"
      sx={{ py: 3, px: 2 }}
    >
      <Typography variant="body2" color="text.secondary">
        &copy; {new Date().getFullYear()} Keep-FE Project. All rights reserved.
      </Typography>
    </Container>
  );
};
