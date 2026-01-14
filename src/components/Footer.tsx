import { Typography } from '@mui/material';
import { Container } from '@mui/system';

export const Footer = () => {
  return (
    <Container
      component="footer"
      maxWidth="lg"
      sx={{ py: 3, px: 2, mt: 'auto' }}
    >
      <Typography variant="body2" color="text.secondary" >
        &copy; {new Date().getFullYear()} Keep-FE Project. All rights reserved.
      </Typography>
    </Container>
  );
};
