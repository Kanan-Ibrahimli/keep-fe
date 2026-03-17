import { IconButton, InputAdornment } from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';

export interface PasswordToggleAdornmentProps {
  visible: boolean;
  onToggle: () => void;
}

export const PasswordToggle = ({
  visible,
  onToggle,
}: PasswordToggleAdornmentProps) => {
  return (
    <InputAdornment position="end">
      <IconButton onClick={onToggle} edge="end">
        {visible ? (
          <VisibilityOffIcon fontSize="small" />
        ) : (
          <VisibilityIcon fontSize="small" />
        )}
      </IconButton>
    </InputAdornment>
  );
};
