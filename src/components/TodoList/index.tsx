import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import { restrictToParentElement, restrictToVerticalAxis } from '@dnd-kit/modifiers';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { List, Typography } from '@mui/material';
import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { todoDeleted, todosReordered, type Todo } from '../../store/todosSlice';
import ConfirmDeleteDialog from '../ConfirmDeleteDialog';
import TodoItem from '../TodoItem';

function TodoList() {
  const todos = useAppSelector((state) => state.todos.items);
  const dispatch = useAppDispatch();

  const [pendingDelete, setPendingDelete] = useState<Todo | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) {
      return;
    }
    dispatch(
      todosReordered({
        activeId: String(active.id),
        overId: String(over.id),
      }),
    );
  };

  const handleConfirmDelete = () => {
    if (pendingDelete) {
      dispatch(todoDeleted(pendingDelete.id));
    }
    setPendingDelete(null);
  };

  if (todos.length === 0) {
    return (
      <Typography color="text.secondary" sx={{ py: 4, textAlign: 'center' }}>
        No tasks yet. Add one above.
      </Typography>
    );
  }

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        modifiers={[restrictToVerticalAxis, restrictToParentElement]}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={todos.map((todo) => todo.id)}
          strategy={verticalListSortingStrategy}
        >
          <List disablePadding>
            {todos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} onRequestDelete={setPendingDelete} />
            ))}
          </List>
        </SortableContext>
      </DndContext>

      <ConfirmDeleteDialog
        open={pendingDelete !== null}
        todoTitle={pendingDelete?.title ?? ''}
        onCancel={() => setPendingDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </>
  );
}

export default TodoList;
