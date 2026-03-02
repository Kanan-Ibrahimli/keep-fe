import {
  Box,
  Container,
  Stack,
  TextField,
  Typography,
  Button,
  ClickAwayListener,
  Paper,
} from '@mui/material';
import { Masonry } from '@mui/lab';
import { useState } from 'react';
import NoteDialog from '../components/notes/NoteDiolog';
import type { Note, NotesLayout } from '../types/notes';
import NoteCard from '../components/notes/NoteCard';
import { useNotes } from '../hooks/useNote';

type NotesProps = {
  layout: NotesLayout;
};

const Notes = ({ layout }: NotesProps) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);

  const { notesQuery, createMutation, deleteMutation, updateMutation } =
    useNotes();
  console.log(notesQuery.data);
  const notes = notesQuery.data || [];

  const handleAddNote = () => {
    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();
    if (!trimmedTitle || !trimmedContent) {
      setIsExpanded(false);
      return;
    }
    createMutation.mutate({
      title: trimmedTitle,
      content: trimmedContent,
    });

    setTitle('');
    setContent('');
    setIsExpanded(false);
  };

  const handleClose = () => {
    if (title.trim() || content.trim()) {
      handleAddNote();
    } else {
      setIsExpanded(false);
    }
  };

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id);
  };

  if (notesQuery.isLoading) return <Typography>Loading...</Typography>;

  return (
    <Container maxWidth="lg">
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4, mb: 6 }}>
        <ClickAwayListener onClickAway={() => isExpanded && handleClose()}>
          <Paper
            elevation={3}
            sx={{
              width: '100%',
              maxWidth: 600,
              p: 1,
              borderRadius: 2,
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Stack spacing={1}>
              {isExpanded && (
                <TextField
                  placeholder="Title"
                  variant="standard"
                  fullWidth
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  InputProps={{
                    disableUnderline: true,
                    sx: { fontWeight: 'bold', px: 1 },
                  }}
                />
              )}

              <TextField
                placeholder="Take a note..."
                variant="standard"
                multiline
                fullWidth
                onFocus={() => setIsExpanded(true)}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                InputProps={{ disableUnderline: true, sx: { px: 1 } }}
              />

              {isExpanded && (
                <Box
                  sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1 }}
                >
                  <Button
                    size="small"
                    onClick={handleClose}
                    sx={{ color: 'text.primary', fontWeight: 'bold' }}
                  >
                    Close
                  </Button>
                </Box>
              )}
            </Stack>
          </Paper>
        </ClickAwayListener>
      </Box>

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
                  content={note.content}
                  onClick={() => setSelectedNote(note)}
                  isSelected={selectedNote?.id === note.id}
                  onDelete={() => {
                    handleDelete(note.id);
                  }}
                />
              </Box>
            ))}
          </Masonry>
        )}
      </Box>

      <NoteDialog
        note={selectedNote}
        onClose={() => setSelectedNote(null)}
        onUpdate={(id, payload) => updateMutation.mutate({ id, ...payload })}
      />
    </Container>
  );
};
export default Notes;
