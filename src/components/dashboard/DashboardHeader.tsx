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
import ViewAgendaOutlinedIcon from '@mui/icons-material/ViewAgendaOutlined';

const DashboardHeader = ({
  onToggleSidebar,
}: {
  onToggleSidebar: () => void;
}) => {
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
      <Toolbar sx={{ minHeight: 64, display: 'flex', justifyContent: 'space-between' }}>
        <Stack direction={"row"} spacing={2} alignItems="center">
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
              backgroundColor: '#f1f3f4',
              px: 2,
              py: 0.75,
              borderRadius: 2,
              width: '60%',
              maxWidth: 720,
            }}
          >
            <SearchIcon sx={{ color: 'text.secondary' }} />
            <InputBase
              placeholder="Search"
              sx={{ ml: 1, flex: 1 }}
            />
          </Box>
  

        <Stack direction="row" spacing={2} alignItems="center">
          <IconButton>
            <RefreshIcon />
          </IconButton>

          <IconButton>
            <ViewAgendaOutlinedIcon />
          </IconButton>

          <Avatar sx={{ ml: 1 }}>P</Avatar>
        </Stack>
      </Toolbar>
    </AppBar>
  );
};

export default DashboardHeader;
