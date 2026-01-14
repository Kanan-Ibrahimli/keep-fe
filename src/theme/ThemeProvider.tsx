import { createContext, useContext, useState } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { createTheme } from '@mui/material/styles';

type ThemeContextType = {
  mode: boolean;
  toggleMode: () => void;
};

const ThemeModeContext = createContext<ThemeContextType | null>(null);

export const AppThemeProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [mode, setMode] = useState(false);

  const toggleMode = () => {
    setMode((prev) => !prev);
  };

  const theme = createTheme({
    palette: {
      mode: mode ? 'dark' : 'light',
      primary: {
        main: '#13eca4',
      },
      background: {
        default: mode ? '#10221c' : '#f6f8f7',
      },
    },
    typography: {
      fontFamily: 'Inter, system-ui, Arial, sans-serif',
    },
    shape: {
      borderRadius: 4,
    },
  });

  return (
    <ThemeModeContext.Provider value={{ mode, toggleMode }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeModeContext.Provider>
  );
};

export function useThemeMode() {
  const ctx = useContext(ThemeModeContext);

  if (!ctx) {
    throw new Error('useThemeMode must be used inside AppThemProvider');
  }
  return ctx;
}
