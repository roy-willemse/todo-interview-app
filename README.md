# Todo

A single-list todo app built as a technical interview exercise. All code in
this repository was written by Claude. React 19 + TypeScript, Material UI,
Redux Toolkit with redux-persist, drag-and-drop reordering, delete behind a
confirmation dialog.

## Requirements

Node 24 LTS. `.nvmrc` is set, so `nvm use` picks it up.

## Getting started

```bash
nvm use
npm install
npm run dev
```

| Script              | Does                              |
| ------------------- | --------------------------------- |
| `npm run dev`       | Vite dev server                   |
| `npm run build`     | Type-check, then production build |
| `npm run typecheck` | `tsc -b`, no emit                 |
| `npm run lint`      | ESLint with the Airbnb ruleset    |
| `npm run preview`   | Serve the built output            |

## Layout

```
src/
  main.tsx                       Provider > PersistGate > CssBaseline > App
  App.tsx                        Page shell
  components/
    AddTodoForm/index.tsx        Text field + submit
    TodoList/index.tsx           DndContext, selects from the store, owns dialog state
    TodoItem/index.tsx           One sortable row: handle, checkbox, delete
    ConfirmDeleteDialog/index.tsx  Delete confirmation
  store/
    index.ts                     configureStore, persistReducer, persistor
    hooks.ts                     Typed useAppDispatch / useAppSelector
    todosSlice.ts                State shape and reducers
```

## Persistence

State is written to `localStorage` under the key `persist:root`. To reset, clear
that key in devtools, or call `persistor.purge()`.
