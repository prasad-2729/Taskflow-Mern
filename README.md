You got the `README.md` uploaded, though pasting directly from the rendered view stripped the Markdown formatting—so GitHub shows plain text with words like `Bash`, `Code snippet`, and a doubled `git clone [https://...](https://...)` link instead of clean headings and code blocks.

To make it render sharply on GitHub:

1. Click the **pencil (Edit) icon** at the top-right corner of the README box.
2. Delete everything inside, and paste the **raw Markdown** using the **copy button** on the top-right corner of the code block below (that keeps the `#`, `**`, and ````` symbols intact):

```markdown
# TaskFlow — Role-Based Task Management App (MERN)

TaskFlow is a full-stack task management web application built with the **MERN stack** (MongoDB Atlas, Express.js, React with Vite, and Node.js). It features secure JWT authentication, role-based access control (Admin vs. User), full CRUD task management, and a modern, responsive dashboard.

## Features
- **JWT Authentication:** Secure user registration and login powered by `bcryptjs` password hashing and JSON Web Tokens.
- **Role-Based Access Control (RBAC):** Custom Express middleware (`protect` and `adminOnly`) restricts task deletion to **Admin** accounts while standard **Users** manage their own tasks.
- **Modern Dashboard UI:** Responsive interface with summary stat cards (Total, In Progress, Completed), status filter pills, color-coded priority badges (`High`, `Medium`, `Low`), and user avatar/role indicators.
- **RESTful CRUD API:** Create, read, update task statuses (`Pending`, `In Progress`, `Completed`), assign priorities, and delete tasks.
- **Cloud Database:** Persisted on **MongoDB Atlas** via Mongoose.

## Tech Stack
- **Frontend:** React.js (Vite), Axios, React Router, Custom CSS
- **Backend:** Node.js, Express.js, Mongoose, JSON Web Token (JWT), bcryptjs, dotenv, CORS
- **Database:** MongoDB Atlas

## Project Structure
```text
taskflow-mern/
├── backend/
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── Task.js
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── tasks.js
│   ├── .env            # Ignored by Git
│   └── server.js
├── frontend/
│   └── src/
│       ├── pages/
│       │   ├── Dashboard.jsx
│       │   ├── Login.jsx
│       │   └── Register.jsx
│       ├── api.js
│       ├── App.jsx
│       └── index.css
├── .gitignore
└── README.md

```

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/prasad-2729/Taskflow-Mern.git
cd Taskflow-Mern

```

### 2. Backend Setup

```bash
cd backend
npm install

```

Create a `.env` file inside `backend/`:

```env
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key
PORT=5000

```

Start the backend server:

```bash
npm run dev

```

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev

```

Open **`http://localhost:5173`** in your browser.


