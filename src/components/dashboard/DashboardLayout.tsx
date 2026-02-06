import { Outlet } from 'react-router-dom';
import { Box, Stack } from '@mui/material';
import Sidebar from './Sidebar';
import DashboardHeader from './DashboardHeader';
import { useState } from 'react';

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <Stack sx={{ minHeight: '100vh' }} >
      <DashboardHeader onToggleSidebar={() => setSidebarOpen((p) => !p)} />

      <Box sx={{ display: 'flex' }}>
        <Sidebar open={sidebarOpen} />

        <Box
          component="main"
          sx={{ 
            p: 3,
            ml: sidebarOpen ? "240px" : "72px",
            transition: 'margin 0.3s ease',
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Stack>
  );
};

export default DashboardLayout;
