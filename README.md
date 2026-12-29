# Draw the ace of spades

    backend/    Express + Socket.IO. Owns the rules and all game data.
    frontend/    React (Vite). Shows the state and asks to draw.

## Development

Run the backend and the Vite dev server in two terminals. Vite proxies `/api` and `/socket.io` to the backend, so no frontend build is needed.

Terminal 1 — backend on http://localhost:3000:

```sh
cd backend
npm install
npm start
```

Terminal 2 — frontend on http://localhost:5173:

```sh
cd frontend
npm install
npm run dev
```

Open http://localhost:5173.

## Production and deployment

In production, Express serves the built React app from `frontend/dist`, along with the API and Socket.IO. Build the frontend first, then start the backend.

From the project's folder:

```sh
npm install --prefix backend
npm install --prefix frontend --include=dev
npm run build --prefix frontend
npm start --prefix backend
```

Open http://localhost:3000 (or the `PORT` provided by the host).

## Deploy on Render

1. Push this folder to a GitHub repository, with `render.yaml` at its root.
2. In the Render Dashboard choose New > Blueprint and pick the repository.
3. Open the `onrender.com` URL that Render gives the service.

### Another way without using `render.yaml` file
Render Web Service settings:

- Language / Runtime: `Node`
- Root Directory: `/`
- Build Command: `npm install --prefix backend && npm install --prefix frontend --include=dev && npm run build --prefix frontend`
- Start Command: `npm start --prefix backend`
- Environment variables: `NODE_ENV=production`, `NODE_VERSION=22`

Rooms are kept in memory: run a single instance. A restart, redeploy or
free-plan spin-down erases all rooms.
