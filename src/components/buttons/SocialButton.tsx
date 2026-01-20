import { Button } from '@mui/material';
import type { ISocialButton } from '../../types/Button';

export const SocialButton = ({ icon: Icon, label, onClick }: ISocialButton) => {
  return (
    <Button
      fullWidth
      variant="outlined"
      startIcon={<Icon />}
      onClick={onClick}
      sx={{ color: 'text.primary', borderColor: 'divider' }}
    >
      {label}
    </Button>
  );
};
