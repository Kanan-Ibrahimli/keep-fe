import { Box, IconButton, Paper, Typography } from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { useNotes } from '../../hooks/useNote';

type NoteCardProps = {
  id: string;
  title?: string;
  content?: string;
  onClick?: () => void;
  isSelected?: boolean;
};

const NoteCard = ({
  id,
  title,
  content,
  onClick,
  isSelected,
}: NoteCardProps) => {
  const { deleteMutation } = useNotes();

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    deleteMutation.mutate(id);
  };
  return (
    <Paper
      elevation={0}
      onClick={onClick}
      sx={{
        p: 2,
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'divider',
        cursor: onClick ? 'pointer' : 'default',
        visibility: isSelected ? 'hidden' : 'visible',
        transition: 'all 0.2s ease-in-out',
        position: 'relative',
        '&:hover': { boxShadow: 2 },
        '&:hover .delete-icon': { opacity: 1 },
      }}
    >
      <Box sx={{ pr: 3 }}>
        {title && (
          <Typography sx={{ fontWeight: 600, mb: 1, fontSize: '1rem' }}>
            {title}
          </Typography>
        )}
        {content && (
          <Typography
            variant="body2"
            sx={{ color: 'text.secondary', whiteSpace: 'pre-wrap' }}
          >
            {content.length > 150 ? `${content.substring(0, 150)}...` : content}
          </Typography>
        )}
      </Box>

      <IconButton
        className="delete-icon"
        size="small"
        onClick={handleDelete}
        sx={{
          position: 'absolute',
          bottom: 4,
          right: 4,
          opacity: 0,
          transition: 'opacity 0.2s',
          '&:hover': { color: 'error.main' },
        }}
      >
        <DeleteOutlineIcon fontSize="small" />
      </IconButton>
    </Paper>
  );
};

export default NoteCard;
