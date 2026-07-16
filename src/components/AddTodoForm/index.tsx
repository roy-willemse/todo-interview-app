import { Box, Button, TextField } from '@mui/material';
import { useState, type FormEvent } from 'react';
import { useAppDispatch } from '../../store/hooks';
import { todoAdded } from '../../store/todosSlice';

function AddTodoForm() {
  const [title, setTitle] = useState('');
  const dispatch = useAppDispatch();
  const trimmed = title.trim();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!trimmed) {
      return;
    }
    dispatch(todoAdded(trimmed));
    setTitle('');
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', gap: 1, mb: 2 }}>
      <TextField
        fullWidth
        size="small"
        label="New task"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <Button type="submit" variant="contained" disabled={!trimmed}>
        Add
      </Button>
    </Box>
  );
}

export default AddTodoForm;
