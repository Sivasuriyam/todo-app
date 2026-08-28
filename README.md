# TaskLedger — Todo Management App

A React + Vite todo manager built against the [JSONPlaceholder](https://jsonplaceholder.typicode.com/todos) REST API, demonstrating full CRUD integration (GET / POST / PATCH / DELETE), search, filtering, loading/error/empty states, and a reusable component structure.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
todo-app/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx              # React entry point
    ├── App.jsx               # Top-level state & orchestration
    ├── App.css               # App styling ("dispatch ledger" theme)
    ├── index.css             # Global reset
    ├── api/
    │   └── todoService.js    # All fetch() calls to JSONPlaceholder live here
    └── components/
        ├── Header.jsx        # Title + Refresh button
        ├── TodoForm.jsx      # Create form with validation
        ├── Toolbar.jsx       # Search input + status filter
        ├── TodoList.jsx      # Maps todos -> TodoItem
        ├── TodoItem.jsx      # Single row: toggle / inline edit / delete
        ├── EmptyState.jsx    # Shown when there's nothing to display
        ├── SkeletonList.jsx  # Loading placeholder rows
        ├── ErrorBanner.jsx   # Error message + retry button
        ├── Pagination.jsx    # Client-side pager
        └── icons.jsx         # Small shared inline SVG icons
```

## Notes on the API

`JSONPlaceholder` is a mock/fake REST API intended for prototyping. It validates
requests and returns realistic-looking responses, but it does **not** actually
persist writes:

- Every `POST /todos` echoes back `id: 201`, regardless of how many you create.
- `PATCH` / `PUT` / `DELETE` return success but don't change anything server-side.

Because of this, `todoService.js` still makes the real network calls (so the
request/response cycle is genuine), and `App.jsx` reconciles the confirmed
result into local state afterwards — new todos get a locally generated id,
edits/deletes update the in-memory list. If you swap in a real backend, you
can delete that reconciliation logic and just use the server's response
directly.

## Features

- Fetch & display todos (title, completion status, id, user)
- Create via POST, with title validation
- Update via PATCH (toggle complete, inline title edit)
- Delete via DELETE
- Search by title
- Filter by All / Pending / Completed
- Loading skeletons, inline error banners with retry, empty states
- Client-side pagination (8 per page)
- Fully responsive layout
