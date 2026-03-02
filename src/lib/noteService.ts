import apiClient from './apiClient';

export type Note = {
  id: string;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
};

export type NotesResponse = {
  success: boolean;
  data: Note[];
};

export type SingleNoteResponse = {
  success: boolean;
  data: Note;
};

export const fetchNotes = async () => {
  const res = await apiClient.get<NotesResponse>('/notes');
  console.log(res.data.data);
  return res.data.data;
};

export const createNote = async (title: string, content: string) => {
  const res = await apiClient.post<SingleNoteResponse>('/notes', {
    title,
    content,
  });
  console.log(res.data.data);
  return res.data.data;
};

export const updateNote = async (id: string, payload: Partial<Note>) => {
  const res = await apiClient.patch<SingleNoteResponse>(
    `/notes/${id}`,
    payload
  );
  console.log(res.data.data);
  return res.data.data;
};

export const deleteNote = async (id: string) => {
  await apiClient.delete(`/notes/${id}`);
};
