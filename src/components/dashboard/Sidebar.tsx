import LightbulbOutlinedIcon from '@mui/icons-material/LightbulbOutlined';
import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined';
import ArchiveOutlinedIcon from '@mui/icons-material/ArchiveOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from '@mui/material';

export const SidebarItems = [
  {
    label: 'Notes',
    path: '/app',   
    icon: LightbulbOutlinedIcon ,
  },
  {
    label: 'Reminders',
    path: '/app/reminders',
    icon: NotificationsOutlinedIcon,
  },
  {
    label: 'Archive',
    path: '/app/archive',
    icon: ArchiveOutlinedIcon,
  },
  {
    label: 'Trash',
    path: '/app/trash',
    icon: DeleteOutlineOutlinedIcon,
  },
];

const Sidebar = ({ open }: { open: boolean }) => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: open ? 240 : 72,
        '& .MuiDrawer-paper': {
          top: 64,
          width: open ? 240 : 72,
          boxSizing: 'border-box',
          transition: 'width 0.3s ease',
        },
      }}
    >
      <List>
        {SidebarItems.map(({ label, path, icon: Icon }) => {
          const isActive = location.pathname === path;

          return (
            <ListItemButton
              key={label}
              selected={isActive}
              onClick={() => navigate(path)}
              sx={{
                borderRadius: '0 20px 20px 0',
                mx: 1,
                justifyContent: open ? 'flex-start' : 'center',
                '&.Mui-selected': {
                  backgroundColor: 'rgba(255, 235, 59, 0.35)',
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: open ? 2 : 0,
                  justifyContent: 'center',
                }}
              >
                <Icon />
              </ListItemIcon>

              {open && <ListItemText primary={label} />}
            </ListItemButton>
          );
        })}
      </List>
    </Drawer>
  );
};

export default Sidebar;
