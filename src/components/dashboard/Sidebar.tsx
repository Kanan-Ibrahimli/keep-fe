import LightbulbOutlinedIcon from '@mui/icons-material/LightbulbOutlined';
import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined';
import ArchiveOutlinedIcon from '@mui/icons-material/ArchiveOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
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
    view: 'notes',
    icon: LightbulbOutlinedIcon,
  },
  {
    label: 'Reminders',
    view: 'reminders',
    icon: NotificationsOutlinedIcon,
  },
  {
    label: 'Archive',
    view: 'archive',
    icon: ArchiveOutlinedIcon,
  },
  {
    label: 'Trash',
    view: 'trash',
    icon: DeleteOutlineOutlinedIcon,
  },
];

type SidebarProps = {
  open: boolean;
  activeView: string;
  isMobile: boolean;
  onClose: () => void;
};

const Sidebar = ({ open, activeView, isMobile, onClose }: SidebarProps) => {
  const handleSelect = (view: string) => {
    window.location.hash = view;

    if (isMobile) {
      onClose();
    }
  };

  return (
    <Drawer
      variant={isMobile ? 'temporary' : 'permanent'}
      open={isMobile ? open : true}
      onClose={onClose}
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
        {SidebarItems.map(({ label, view, icon: Icon }) => {
          const isActive = activeView === view;

          return (
            <ListItemButton
              key={label}
              selected={isActive}
              onClick={() => handleSelect(view)}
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
