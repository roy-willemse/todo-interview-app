import { Container, Paper, Typography } from '@mui/material';
import AddTodoForm from './components/AddTodoForm';
import TodoList from './components/TodoList';

function App() {
  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Simple Todo List Application
      </Typography>
      <Typography variant="body1" component="p" gutterBottom>
        This is a simple todo list application built for the purpose of technical interviews.
      </Typography>
      <Paper variant="outlined" sx={{ p: 2 }}>
        <AddTodoForm />
        <TodoList />
      </Paper>
    </Container>
  );
}

export default App;
