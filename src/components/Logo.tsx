import { Typography } from '@mui/material';
import EditNoteIcon from '@mui/icons-material/EditNote';

export const Logo = () => {
  return (
    <>
      <EditNoteIcon />
      <Typography variant="h5" fontWeight="bold">
        MindKeep
      </Typography>
    </>
  );
};
