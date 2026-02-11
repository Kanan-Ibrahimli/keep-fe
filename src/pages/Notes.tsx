import {
  Box,
  Container,
  IconButton,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { Masonry } from '@mui/lab';
import AddIcon from '@mui/icons-material/Add';
import { useState } from 'react';
import NoteDialog from '../components/notes/NoteDiolog';
import type { Note, NotesLayout } from '../types/notes';
import NoteCard from '../components/notes/NoteCard';

type NotesProps = {
  layout: NotesLayout;
};

const Notes = ({ layout }: NotesProps) => {
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);

  const addNote = () => {
    const trimmed = title.trim();
    if (!trimmed) return;
    setNotes((prev) => [
      { id: Date.now().toString(), title: trimmed },
      ...prev,
    ]);
    setTitle('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addNote();
    }
  };

  return (
    <Container maxWidth="lg">
      <Stack
        direction="row"
        spacing={1}
        sx={{ justifyContent: 'center', mt: 2, position: 'relative' }}
      >
        <TextField
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Take a note..."
          variant="outlined"
          fullWidth
          sx={{ width: '50%' }}
          onKeyDown={handleKeyDown}
        />

        <IconButton
          color="primary"
          sx={{ position: 'absolute', right: '25%', top: '15%' }}
          onClick={addNote}
          disabled={!title.trim()}
        >
          <AddIcon fontSize="small" />
        </IconButton>
      </Stack>

      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
        {notes.length === 0 ? (
          <Typography variant="body2" color="text.secondary">
            No notes yet
          </Typography>
        ) : (
          <Masonry
            columns={layout === 'list' ? 1 : { sm: 2, md: 4 }}
            spacing={2}
            sx={{
              width: layout === 'list' ? '50%' : '100%',
              alignContent: 'center',
            }}
          >
            {notes.map((note) => (
              <Box key={note.id}>
                <NoteCard
                  title={note.title}
                  onClick={() => setSelectedNote(note)}
                  isSelected={selectedNote?.id === note.id}
                />
              </Box>
            ))}
          </Masonry>
        )}
      </Box>

      <NoteDialog note={selectedNote} onClose={() => setSelectedNote(null)} />
    </Container>
  );
};
export default Notes;
