import { Paper, Typography } from '@mui/material';

type NoteCardProps = {
  title: string;
  onClick?: () => void;
};

const NoteCard = ({ title, onClick }: NoteCardProps) => {
  return (
    <Paper
      elevation={0}
      onClick={onClick}
      sx={{
        p: 1.5,
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'divider',
        cursor: onClick ? 'pointer' : 'default',
      }}
    >
      <Typography
        sx={{
          fontWeight: 600,
          overflowWrap: 'anywhere',
          wordBreak: 'break-word',
          whiteSpace: 'pre-wrap',
        }}
      >
        {title}
      </Typography>
    </Paper>
  );
};

export default NoteCard;
