import MailOutlineIcon from '@mui/icons-material/MailOutline';
import LockOutlineIcon from '@mui/icons-material/LockOutline';

export const FIELDS = [
  {
    name: 'email',
    label: 'Email Address',
    placeholder: 'name@example.com',
    type: 'text',
    startIcon: MailOutlineIcon,
  },
  {
    name: 'password',
    label: 'Password',
    placeholder: '••••••••',
    type: 'password',
    startIcon: LockOutlineIcon,
  },
] as const;
