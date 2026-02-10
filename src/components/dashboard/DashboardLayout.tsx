import { useLocation } from 'react-router-dom';
import { Box, Stack } from '@mui/material';
import Sidebar from './Sidebar';
import DashboardHeader from './DashboardHeader';
import { useState } from 'react';
import Notes from '../../pages/Notes';
import Reminders from '../../pages/Reminders';
import Archive from '../../pages/Archive';
import Trash from '../../pages/Trash';
import { useTheme, useMediaQuery } from '@mui/material';
import { useEffect } from 'react';

const SIDEBAR_STORAGE_KEY = 'keep.sidebar.open';
type NotesLayout = 'list' | 'grid';

const DashboardLayout = () => {
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const activeView = location.hash.replace('#', '') || 'notes';

  const getInitialSidebarState = (isMobile: boolean) => {
    if (isMobile) {
      return false;
    }
    const saved = localStorage.getItem(SIDEBAR_STORAGE_KEY);
    return saved === null ? true : saved === 'true';
  };
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() =>
    getInitialSidebarState(isMobile)
  );

  const [notesLayout, setNotesLayout] = useState<NotesLayout>('list');

  const toggleNotesLayout = () => {
    setNotesLayout((prev) => (prev === 'list' ? 'grid' : 'list'));
  };

  const handleToggleSidebar = () => {
    setSidebarOpen((prev) => {
      const newState = !prev;
      localStorage.setItem(SIDEBAR_STORAGE_KEY, newState.toString());
      return newState;
    });
  };

  const renderContent = () => {
    switch (activeView) {
      case 'reminders':
        return <Reminders />;
      case 'archive':
        return <Archive />;
      case 'trash':
        return <Trash />;
      default:
        return <Notes layout={notesLayout} />;
    }
  };

  useEffect(() => {
    if (isMobile) {
      setSidebarOpen(false);
    }
  }, [isMobile]);

  return (
    <Stack sx={{ minHeight: '100vh' }}>
      <DashboardHeader
        onToggleSidebar={handleToggleSidebar}
        isMobile={isMobile}
        onToggleNotesLayout={toggleNotesLayout}
        notesLayout={notesLayout}
      />

      <Box sx={{ display: 'flex' }}>
        <Sidebar
          open={sidebarOpen}
          activeView={activeView}
          isMobile={isMobile}
          onClose={() => setSidebarOpen(false)}
        />

        <Box
          component="main"
          sx={{
            p: 3,
            flexGrow: 1,
            ml: isMobile ? 0 : sidebarOpen ? '240px' : '72px',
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
