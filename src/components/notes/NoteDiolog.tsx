import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  Stack,
  Typography,
} from '@mui/material';
import type { Note } from '../../types/notes';

type NoteDialogProps = {
  note: Note | null;
  onClose: () => void;
};

const NoteDialog = ({ note, onClose }: NoteDialogProps) => {
  return (
    <Dialog open={!!note} onClose={onClose} fullWidth maxWidth="sm" transitionDuration={200}>
      <DialogTitle
        sx={{
          fontWeight: 600,
          overflowWrap: 'anywhere',
          wordBreak: 'break-word',
        }}
      >
        {note?.title}
      </DialogTitle>

      <Divider />

      <DialogContent sx={{ pt: 2 }}>
        <Typography variant="body2" color="text.secondary">
          No content yet.
        </Typography>

        <Stack direction="row" justifyContent="flex-end" sx={{ mt: 2 }}>
          <Button onClick={onClose}>Close</Button>
        </Stack>
      </DialogContent>
    </Dialog>
  );
};

export default NoteDialog;
