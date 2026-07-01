# Basic Chat App (Vedaz Assignment)

A simple chat application built with React (frontend) and Node.js/Express (backend, REST API).

## Tech Stack
- **Frontend:** React (Vite)
- **Backend:** Node.js, Express (REST APIs)
- **Storage:** In-memory (no database needed for this basic version)

## Features
- Send and receive messages
- Dummy user login
- Timestamps shown on every message
- Messages refresh automatically every 2 seconds (polling)

## How to Run Locally

### 1. Start the backend
```
cd server
npm install
npm start
```
Server runs on `http://localhost:5000`

### 2. Start the frontend (in a new terminal)
```
cd client
npm install
npm run dev
```
Frontend runs on `http://localhost:5173`

### 3. Login
Use username: `guest`, password: `guest`
(or `akshitha` / `1234`)

## Notes
- REST APIs were used instead of Socket.io for real-time messaging (as allowed in the assignment instructions), with the frontend polling the backend every 2 seconds for new messages.
- Login is a simple dummy authentication check against an in-memory user list, as permitted by the assignment.
- Code is kept intentionally simple and clean, focused on demonstrating client-server communication structure.
