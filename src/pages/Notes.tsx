import {
  Box,
  Container,
  IconButton,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useState } from 'react';
import NoteDialog from '../components/notes/NoteDiolog';
import type { Note } from '../types/notes';
import NoteCard from '../components/notes/NoteCard';

type NotesProps = {
  layout: 'list' | 'grid';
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

      <Box sx={{ mt: 3 }}>
        {notes.length === 0 ? (
          <Typography variant="body2" color="text.secondary" align="center">
            No notes yet
          </Typography>
        ) : layout === 'list' ? (
          <Stack spacing={1.5} sx={{ alignItems: 'center' }}>
            {notes.map((note) => (
              <Box key={note.id} sx={{ width: '50%' }}>
                <NoteCard
                  title={note.title}
                  onClick={() => setSelectedNote(note)}
                />
              </Box>
            ))}
          </Stack>
        ) : (
          <Box
            sx={{
              width: '100%',
              display: 'flex',
              flexWrap: 'wrap',
              gap: 2,
              justifyContent: 'flex-start',
            }}
          >
            {notes.map((note) => (
              <Box key={note.id} sx={{ width: 240 }}>
                <NoteCard
                  title={note.title}
                  onClick={() => setSelectedNote(note)}
                />
              </Box>
            ))}
          </Box>
        )}
      </Box>

      <NoteDialog note={selectedNote} onClose={() => setSelectedNote(null)} />
    </Container>
  );
};
export default Notes;
