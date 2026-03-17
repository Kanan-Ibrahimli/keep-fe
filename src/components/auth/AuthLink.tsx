import { Link, Typography } from '@mui/material';

const AUTHLINKS = [
  { id: 0, href: '/terms', label: 'Terms of Service' },
  { id: 1, href: '/privacy', label: 'Privacy Policy' },
];

export const AuthLink = () => {
  return (
    <Typography
      variant="caption"
      sx={{ color: 'text.secondary', textAlign: 'center', mt: 3 }}
    >
      By clicking continue, you agree to our{' '}
      {AUTHLINKS.map(({ id, href, label }) => (
        <span key={id}>
          <Link
            href={href}
            sx={{
              color: 'text.primary',
              fontWeight: 'bold',
              cursor: 'pointer',
            }}
          >
            {label}
          </Link>
          {id === 0 ? ' and ' : '.'}
        </span>
      ))}
    </Typography>
  );
};
