import { Button } from '@mui/material';

interface SocialButtonProps {
  icon: React.ElementType;
  label: string;
  onClick?: () => void;
}

export const SocialButton = ({ icon: Icon, label, onClick }: SocialButtonProps) => {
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
