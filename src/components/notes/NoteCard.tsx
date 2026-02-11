import { Paper, Typography } from '@mui/material';

type NoteCardProps = {
  title: string;
  onClick?: () => void;
  isSelected?: boolean;
};

const NoteCard = ({ title, onClick, isSelected }: NoteCardProps) => {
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
        visibility: isSelected ? 'hidden' : 'visible', 
        transition: 'visibility 0s'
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
