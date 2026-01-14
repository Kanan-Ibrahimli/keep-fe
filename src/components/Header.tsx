import { Box } from '@mui/system';
import { useThemeMode } from '../theme/ThemeProvider';
import { Button } from '@mui/material';

export const Header = () => {
  const { mode, toggleMode } = useThemeMode();

  return (
    <Box style={{ marginBottom: 200 }}>
      <Button variant="contained" onClick={toggleMode}>
        Switch to {mode === true ? 'dark' : 'light'}
      </Button>
    </Box>
  );
};
