# Internet Protocol Explorer

A beginner-friendly interactive guide to nine internet protocols, built with React, Tailwind CSS, and FastAPI. Explore short lessons, trace a pretend website connection, and split a message into pretend packets.

> **Learning simulations only.** This project does not perform DNS lookups, ping hosts, open website connections, transfer files, or send messages over a real network. The connection lab uses a reserved example IP address; the packet lab processes sample text only inside the application.

## What you'll find

- **Overview:** A dashboard introducing the protocols and learning activities.
- **Protocol explorer:** Search and filter simple explanations of DNS, TCP, UDP, IP, HTTP, HTTPS, TLS, DHCP, and FTP.
- **Connection lab:** Enter a domain, such as `google.com`, to step through a fictional website connection.
- **Packet lab:** Split a message into numbered sample packets and reconstruct it.
- **Learning center:** Everyday analogies and examples for networking concepts.

## Project layout

```text
backend/
  app/
    main.py
  tests/
    test_simulations.py
  requirements.txt
frontend/
  src/
    api/client.js
    components/
    App.jsx
    main.jsx
    styles.css
  index.html
  package.json
```

## Requirements

- Python 3.10 or later
- Node.js 18 or later and npm

## Run locally

Open **two terminals** from the project directory.

### 1. Start the FastAPI backend

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```

The API is available at <http://127.0.0.1:8000>. Its interactive documentation is at <http://127.0.0.1:8000/docs>.

### 2. Start the React frontend

```powershell
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite, usually <http://localhost:5173>. During development Vite forwards `/api` requests to the local FastAPI server.

To use a different backend URL, create a `frontend/.env.local` file with:

```dotenv
VITE_API_URL=http://127.0.0.1:8000
```

For production, build the static frontend with `npm run build`; the result is in `frontend/dist`. Serve the static files and run the backend separately, setting `VITE_API_URL` to the backend's public URL **when building**. For a separate frontend and backend deployment, configure the backend CORS allowlist in `backend/app/main.py` for your frontend origin.

## Run backend tests

With the backend virtual environment activated:

```powershell
cd backend
python -m unittest discover -s tests -v
```

The tests cover the protocol catalog, input validation, and simulated connection and packet behavior.
