# Chat App (MERN + Socket.IO) (https://chat-app-gamma-flax.vercel.app)

A real-time chat application with authentication, user profiles (with image upload), and live messaging.



## Features

- **JWT cookie-based authentication** (signup/login/logout)
- **User discovery**: fetch all users except the logged-in user
- **Profile updates**: upload profile pictures (Cloudinary)
- **Real-time messaging**: Socket.IO delivers new messages instantly
- **Conversation persistence**: messages stored in MongoDB
- **Online users** indicator (emits `getOnlineUsers`)

## Tech Stack

- **Frontend**: React (Vite), Socket.IO client
- **Backend**: Node.js + Express (Socket.IO), MongoDB (Mongoose)
- **Auth**: JSON Web Tokens stored in **httpOnly cookies**
- **File uploads**: Multer (memory storage) + Cloudinary

## Project Structure

- `backend/`
  - Express server, routes, controllers, models
  - `SocketIO/server.js`: Socket.IO server + online user tracking
- `frontend/`
  - React app, contexts/hooks for auth + socket messaging

## Environment Variables

### Backend (`backend/`)
Create a `.env` file in `backend/` with:

- `PORT` (optional, default: `3001`)
- `MONGODB_URI`
- `JWT_TOKEN` (used to sign/verify JWT)
- `FRONTEND_ORIGIN` (CORS + Socket.IO CORS)

Cloudinary (only required if you upload profile pictures):
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

Screenshots
<img width="1434" height="712" alt="Screenshot 2026-07-02 at 1 05 24 PM" src="https://github.com/user-attachments/assets/bf2ed629-bd40-4c72-976e-9a7b47bf43b4" />
<img width="1434" height="706" alt="Screenshot 2026-07-02 at 1 04 54 PM" src="https://github.com/user-attachments/assets/f81bd2b2-aeef-47be-bfa4-f1bb49eeceb3" />
<img width="1434" height="721" alt="Screenshot 2026-07-02 at 1 08 36 PM" src="https://github.com/user-attachments/assets/2f2f8cbd-fa98-4dd3-99b1-ca2df93e46a8" />
<img width="1434" height="721" alt="Screenshot 2026-07-02 at 1 06 19 PM" src="https://github.com/user-attachments/assets/ded17481-bd87-40f7-beff-4be8108844f7" />


### Frontend (`frontend/`)
The frontend must point Socket.IO to your backend.
Create a `.env` file in `frontend/` with:

- `VITE_BACKEND_URL` (example: `http://localhost:3001`)

## API Routes

### Auth & Users (`backend/routes/user.route.js`)
- `POST /api/user/signup`
  - Body: `fullname`, `email`, `password`, `confirmPassword`
  - Optional file: `profilePic`
- `POST /api/user/login`
  - Body: `email`, `password`
- `POST /api/user/logout`
- `GET /api/user/allusers`
- `PUT /api/user/profile`
  - Optional file: `profilePic`

### Messages (`backend/routes/message.route.js`)
All are protected by `secureRoute` (JWT cookie).

- `POST /api/message/send/:id`
  - Params: `:id` = receiver user id
  - Body: `{ "message": "..." }`
- `GET /api/message/get/:id`
  - Params: `:id` = chat user id

## Real-Time Events (Socket.IO)

- Client connects with `query: { userId }`
- Server emits:
  - `getOnlineUsers` with an array of currently online user ids
  - `newMessage` to the receiver socket id (when a message is sent)

## Setup & Run Locally

### 1) Backend
```bash
cd backend
npm install
npm run dev
```

### 2) Frontend
```bash
cd ../frontend
npm install
npm run dev
```

Open the frontend URL shown by Vite (commonly `http://localhost:5173`).

## Deployment (Render + Vercel)

- `backend/` is configured to run with `node index.js`.
- `frontend/vercel.json` contains rewrites for:
  - `/api/*` → Render backend
  - `/socket.io/*` → Render backend

Backend should be deployed with environment variables:
- `MONGODB_URI`
- `JWT_TOKEN`
- `FRONTEND_ORIGIN`
- Cloudinary vars (if using uploads)

## Notes / Security Considerations

- JWT is stored in a **cookie** (`httpOnly`).
- `secureRoute` validates the cookie token and attaches `req.user`.
- Multer allows only `image/*` up to 5MB.

---

## License

MIT

