import { Box, Typography } from '@mui/material';
import AccountCircleRoundedIcon from '@mui/icons-material/AccountCircleRounded';

export const AuthContent = () => {
  return (
    <>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <Typography variant="h2" fontWeight={'bold'}>
          {' '}
          Capture your thoughts. Organize your life.
        </Typography>
        <Typography color="primary" fontSize={20} maxWidth={600}>
          {' '}
          Join 2M+ users who trust MindKeep for their daily notes, project
          planning and creative sparks.
        </Typography>
      </Box>
      <Box sx={{ display: 'flex', gap: 3 }}>
        <AccountCircleRoundedIcon />
        <Typography variant="body2" sx={{ opacity: 0.5 }}>
          Organizing productivity since 2024
        </Typography>
      </Box>
    </>
  );
};
