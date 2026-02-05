import { Button, Stack, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../constants/routes';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <Stack spacing={2} sx={{ p: 4 }}>
      <Typography variant="h4">404 - Page not found.</Typography>
      <Typography color="text.secondary">
        The page you are looking for does not exist.
      </Typography>
      <Button variant="contained" onClick={() => navigate(ROUTES.HOME)}>
        Go Home
      </Button>
    </Stack>
  );
}
