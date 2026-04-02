# LeadTasks | Task Management System

Thanks for taking the time to review my submission for the Lead Web Praxis Media Full Stack Developer (Backend Focus) role.

This is a lightweight, secure Task Management application designed to handle personal productivity across multiple users. I've focused on creating a robust backend balanced with a clean, modern frontend that emphasizes usability and performance.

## The Approach

My goal was to build a solution that is both functional and secure without being over-engineered. 
- Backend: Built with Node.js and Express for speed and flexibility.
- Database: Used MongoDB (with Mongoose) for flexible data modeling and easy scalability.
- Security: Implemented standard industry practices like Bcrypt for password hashing and JWT for stateful user sessions.
- Frontend: Created a sleek, "glassmorphism" inspired UI using React and pure CSS to show that premium designs don't always need heavy frameworks.

## Getting Started

To run this project locally, you'll need Node.js and a MongoDB instance (local or Atlas) ready to go.

### 1. Clone & Setup
```bash
git clone <your-repo-link>
cd <repo-folder>
```

### 2. Backend Configuration
1. Head over to the server directory: cd server
2. Install the necessary packages: npm install
3. Set up your environment: cp .env.example .env
4. Make sure to add your MONGO_URI and JWT_SECRET in the new .env file.
5. Start the dev server: npm run dev (Runs on http://localhost:5000)

### 3. Frontend Configuration
1. In a new terminal, go to the client folder: cd client
2. Install dependencies: npm install
3. Launch the app: npm run dev (Runs on http://localhost:5173)

---

## Key Features & Technical Details

### User Auth & Security
- Registration & Login: Secure email/password auth with JWT-signed tokens.
- Data Privacy: All Task queries are strictly scoped to the authenticated user's ID—preventing any cross-user data leakage.
- Route Protection: Middleware ensures that only authorized users can access the task API.

### Task Management
- Full CRUD operations for tasks (Create, Read, Update, Delete).
- Ability to track Title, Description, Due Date, Priority, and Status.
- Integrated filtering in the dashboard to sort by status or priority levels.

### Design & UX
- Responsive "Aether" Dark Theme (Slate/Indigo).
- Glassmorphism UI elements for a premium, modern feel.
- Interactive status toggles and real-time UI feedback.

---

## Documentation
Detailed API documentation can be found in [API_SPEC.md](./API_SPEC.md). I have also included a **Postman Collection** in the `postman/` directory to facilitate quick and easy testing of all endpoints.

## Author
David Obonyo
Full-Stack Developer Assessment - April 2026

Looking forward to hearing your feedback!
