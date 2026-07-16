import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import { Checkbox, IconButton, ListItem, ListItemText } from '@mui/material';
import { useAppDispatch } from '../../store/hooks';
import { todoToggled, type Todo } from '../../store/todosSlice';

interface TodoItemProps {
  todo: Todo;
  onRequestDelete: (todo: Todo) => void;
}

function TodoItem({ todo, onRequestDelete }: TodoItemProps) {
  const dispatch = useAppDispatch();
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: todo.id,
  });

  return (
    <ListItem
      ref={setNodeRef}
      divider
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.4 : 1,
      }}
      secondaryAction={
        <IconButton
          edge="end"
          aria-label={`Delete ${todo.title}`}
          onClick={() => onRequestDelete(todo)}
        >
          <DeleteOutlinedIcon />
        </IconButton>
      }
    >
      <IconButton
        {...attributes}
        {...listeners}
        aria-label={`Reorder ${todo.title}`}
        size="small"
        sx={{ cursor: 'grab', mr: 0.5, touchAction: 'none' }}
      >
        <DragIndicatorIcon fontSize="small" />
      </IconButton>

      <Checkbox
        edge="start"
        disableRipple
        checked={todo.completed}
        onChange={() => dispatch(todoToggled(todo.id))}
        slotProps={{ input: { 'aria-label': `Mark ${todo.title} as done` } }}
      />

      <ListItemText
        primary={todo.title}
        slotProps={{
          primary: {
            sx: {
              textDecoration: todo.completed ? 'line-through' : 'none',
              color: todo.completed ? 'text.disabled' : 'text.primary',
              wordBreak: 'break-word',
            },
          },
        }}
      />
    </ListItem>
  );
}

export default TodoItem;
