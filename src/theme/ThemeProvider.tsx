import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';

const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: 'class',
  },
  colorSchemes: {
    light: {
      palette: {
        primary: { main: '#13eca4' },
        background: { default: '#f6f8f7', paper: '#ffffff' },
        text: {
          primary: '#1f1f1f',
          secondary: '#5f6368',
        },
      },
    },
    dark: {
      palette: {
        primary: { main: '#13eca4' },
        background: {
          default: '#10221c',
          paper: 'rgba(255,255,255,0.08)',
        },
        text: {
          primary: '#eaeaea',
          secondary: 'rgba(255,255,255,0.7)',
        },
      },
    },
  },
  typography: {
    fontFamily: 'Inter, system-ui, Arial, sans-serif',
  },
  shape: {
    borderRadius: 4,
  },
});

export const AppThemeProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};
