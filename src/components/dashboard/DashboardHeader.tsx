import {
  AppBar,
  Toolbar,
  IconButton,
  Box,
  InputBase,
  Avatar,
  Typography,
  Stack,
} from '@mui/material';

import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import RefreshIcon from '@mui/icons-material/Refresh';
import ViewModuleOutlinedIcon from '@mui/icons-material/ViewModuleOutlined';
import ViewAgendaOutlinedIcon from '@mui/icons-material/ViewAgendaOutlined';
import { ThemeToggleButton } from '../buttons/ThemeToggleButton';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useEffect, useState } from 'react';

type DashboardHeaderProps = {
  onToggleSidebar: () => void;
  isMobile: boolean;
  notesLayout: 'list' | 'grid';
  onToggleNotesLayout: () => void;
};
const DashboardHeader = ({
  onToggleSidebar,
  isMobile,
  notesLayout,
  onToggleNotesLayout,
}: DashboardHeaderProps) => {
  const [searchActive, setSearchActive] = useState(false);

  useEffect(() => {
    if (!isMobile) {
      setSearchActive(false);
    }
  }, [isMobile]);

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        backgroundColor: 'background.default',
        color: 'text.primary',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Toolbar
        sx={{ minHeight: 64, display: 'flex', justifyContent: 'space-between' }}
      >
        <Stack direction={'row'} spacing={2} alignItems="center">
          <IconButton onClick={onToggleSidebar}>
            <MenuIcon />
          </IconButton>

          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              letterSpacing: 1,
            }}
          >
            KEEP
          </Typography>
        </Stack>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: 'background.paper',
            px: 2,
            py: 0.75,
            borderRadius: 2,
            width: isMobile ? '100%' : '60%',
            maxWidth: 720,
            position: isMobile && searchActive ? 'absolute' : 'relative',
            left: isMobile && searchActive ? 56 : 'auto',
            zIndex: isMobile && searchActive ? 1 : 'auto',
          }}
          onClick={() => setSearchActive(true)}
        >
          {isMobile && searchActive ? (
            <IconButton
              size="small"
              onMouseDown={(e) => {
                e.preventDefault();
                setSearchActive(false);
              }}
            >
              <ArrowBackIcon />
            </IconButton>
          ) : (
            <SearchIcon sx={{ color: 'text.secondary' }} />
          )}

          <InputBase placeholder="Search" sx={{ ml: 1, flex: 1 }} />
        </Box>

        {!(isMobile && searchActive) && (
          <Stack direction="row" spacing={2} alignItems="center">
            <IconButton>
              <RefreshIcon />
            </IconButton>

            <ThemeToggleButton />

            <IconButton onClick={onToggleNotesLayout}>
              {notesLayout === 'list' ? (
                <ViewModuleOutlinedIcon />
              ) : (
                <ViewAgendaOutlinedIcon />
              )}
            </IconButton>

            <Avatar sx={{ ml: 1 }}>P</Avatar>
          </Stack>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default DashboardHeader;
