# Draw the ace of spades

    server/    Express + Socket.IO. Owns the rules and all game data.
    client/    React (Vite). Shows the state and asks to draw.

## Development

Run the backend and the Vite dev server in two terminals. Vite proxies `/api` and `/socket.io` to the backend, so no client build is needed.

Terminal 1 — backend on http://localhost:3000:

```sh
cd server
npm install
npm start
```

Terminal 2 — frontend on http://localhost:5173:

```sh
cd client
npm install
npm run dev
```

Open http://localhost:5173.

## Production and deployment

In production, Express serves the built React app from `client/dist`, along with the API and Socket.IO. Build the client first, then start the server.

From the `card-game` folder:

```sh
npm install --prefix server
npm install --prefix client --include=dev
npm run build --prefix client
npm start --prefix server
```

Open http://localhost:3000 (or the `PORT` provided by the host).

## Deploy on Render

1. Push this folder to a GitHub repository, with `render.yaml` at its root.
2. In the Render Dashboard choose New > Blueprint and pick the repository.
3. Open the `onrender.com` URL that Render gives the service.

### Another way without using `render.yaml` file
Render Web Service settings:

- Language / Runtime: `Node`
- Root Directory: `card-game`
- Build Command: `npm install --prefix server && npm install --prefix client --include=dev && npm run build --prefix client`
- Start Command: `npm start --prefix server`
- Environment variables: `NODE_ENV=production`, `NODE_VERSION=22`

Rooms are kept in memory: run a single instance. A restart, redeploy or
free-plan spin-down erases all rooms.
