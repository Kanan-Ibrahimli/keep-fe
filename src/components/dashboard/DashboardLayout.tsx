import { useLocation } from 'react-router-dom';
import { Box, Stack } from '@mui/material';
import Sidebar from './Sidebar';
import DashboardHeader from './DashboardHeader';
import {  useState } from 'react';
import Notes from '../../pages/Notes';
import Reminders from '../../pages/Reminders';
import Archive from '../../pages/Archive';
import Trash from '../../pages/Trash';

const SIDEBAR_STORAGE_KEY = 'keep.sidebar.open';

const getInitialSidebarState = () => {
  const saved = localStorage.getItem(SIDEBAR_STORAGE_KEY);
  return saved === null ? true : saved === 'true';
};

const DashboardLayout = () => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(getInitialSidebarState);
  console.log('location', location);
  const activeView = location.hash.replace('#', '') || 'notes';

  const handleToggleSidebar = () => {
    setSidebarOpen((prev) => {
      const newState = !prev;
      localStorage.setItem(SIDEBAR_STORAGE_KEY, newState.toString());
      return newState;
    });
  }

  const renderContent = () => {
    switch (activeView) {
      case 'reminders':
       return <Reminders />;
      case 'archive':
        return <Archive />;
      case 'trash':
        return <Trash />;
      default:
        return <Notes />;
    }
  }

  return (
    <Stack sx={{ minHeight: '100vh' }} >
      <DashboardHeader onToggleSidebar={handleToggleSidebar} />

      <Box sx={{ display: 'flex' }}>
        <Sidebar open={sidebarOpen} activeView={activeView} />

        <Box
          component="main"
          sx={{ 
            p: 3,
            ml: sidebarOpen ? "240px" : "72px",
            transition: 'margin 0.3s ease',
          }}
        >
          {renderContent()}
        </Box>
      </Box>
    </Stack>
  );
};

export default DashboardLayout;
