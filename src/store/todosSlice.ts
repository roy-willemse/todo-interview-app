import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit';

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

export interface TodosState {
  items: Todo[];
}

const initialState: TodosState = {
  items: [],
};

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    todoAdded: {
      reducer(state, action: PayloadAction<Todo>) {
        state.items.push(action.payload);
      },
      prepare(title: string) {
        return {
          payload: {
            id: nanoid(),
            title,
            completed: false,
          },
        };
      },
    },

    todoToggled(state, action: PayloadAction<string>) {
      const todo = state.items.find((item) => item.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },

    todoDeleted(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },

    todosReordered(state, action: PayloadAction<{ activeId: string; overId: string }>) {
      const { activeId, overId } = action.payload;
      const from = state.items.findIndex((item) => item.id === activeId);
      const to = state.items.findIndex((item) => item.id === overId);

      if (from === -1 || to === -1 || from === to) {
        return;
      }

      const [moved] = state.items.splice(from, 1);
      if (moved) {
        state.items.splice(to, 0, moved);
      }
    },
  },
});

export const { todoAdded, todoToggled, todoDeleted, todosReordered } = todosSlice.actions;

export default todosSlice.reducer;
