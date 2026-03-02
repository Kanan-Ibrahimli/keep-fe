import {
  Button,
  Dialog,
  DialogContent,
  Stack,
  TextField,
  DialogActions,
} from '@mui/material';
import { useEffect, useState } from 'react';
import type { Note } from '../../types/notes';

type NoteDialogProps = {
  note: Note | null;
  onClose: () => void;
  onUpdate?: (id: string, payload: { title: string; content: string }) => void;
};

const NoteDialog = ({ note, onClose, onUpdate }: NoteDialogProps) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (note) {
      setTitle(note.title || '');
      setContent(note.content || '');
    }
  }, [note]);

  const handleSave = () => {
    if (note) {
      if (title !== note.title || content !== note.content) {
        onUpdate?.(note.id, { title, content });
      }
    }
    onClose();
  };

  return (
    <Dialog
      open={!!note}
      onClose={handleSave}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: { borderRadius: 2, p: 1 },
      }}
    >
      <DialogContent>
        <Stack spacing={1}>
          <TextField
            placeholder="Title"
            variant="standard"
            fullWidth
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            InputProps={{
              disableUnderline: true,
              sx: { fontSize: '1.25rem', fontWeight: 600 },
            }}
          />
          <TextField
            placeholder="Note"
            variant="standard"
            multiline
            fullWidth
            minRows={4}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            InputProps={{ disableUnderline: true }}
            autoFocus
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button
          onClick={handleSave}
          sx={{ fontWeight: 'bold', color: 'text.primary' }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default NoteDialog;
