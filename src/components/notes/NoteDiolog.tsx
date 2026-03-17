import {
  Button,
  Dialog,
  DialogContent,
  Stack,
  TextField,
  DialogActions,
} from '@mui/material';
import { useState } from 'react';
import type { Note } from '../../types/notes';
import { useNotes } from '../../hooks/useNote';

type NoteDialogProps = {
  note: Note | null;
  onClose: () => void;
};

const NoteDialog = ({ note, onClose }: NoteDialogProps) => {
  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');

  const { updateMutation } = useNotes();

  const handleSave = () => {
    if (!note) return;

    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (trimmedTitle !== note.title || trimmedContent !== note.content) {
      updateMutation.mutate({
        id: note.id,
        title: trimmedTitle,
        content: trimmedContent,
      });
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
