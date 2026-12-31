# Remote Classroom

**An online classroom for rural colleges.** Teachers can share course materials, collect assignments and record attendance. Students join with a class code and use one account to access their classes, coursework and attendance reports.

[**Open the website**](https://class-project-swart.vercel.app/) · [Create an account](https://class-project-swart.vercel.app/register) · [Sign in](https://class-project-swart.vercel.app/login) · [API status](https://class-project-rbe0.onrender.com/)

[Interactive demo](#interactive-demo) · [Walkthrough](#walkthrough) · [Local setup](#local-setup) · [Configuration](#configuration) · [Deployment](#deployment) · [API reference](#api-reference) · [Troubleshooting](#troubleshooting)

## Interactive demo

Explore both workspaces without signing in. Choose a role on the homepage or open a local link below while Vite is running.

| Homepage button | Local preview | Try it |
| --- | --- | --- |
| **Enter student workspace** | [Student overview](http://localhost:5173/preview/student) | Open **My classes**, choose a course, mark a lesson complete and check **Attendance**. |
| **I’m a teacher** | [Teacher overview](http://localhost:5173/preview/teacher) | Open **Manage classes** to add a class, then go to **Assignments** and select **Create assignment**. |

The demo uses sample data. Refreshing the page resets changes. To save coursework, upload files or join a live session, sign in and use the [account walkthrough](#walkthrough).

To run just the demo from a cloned repository, run `npm ci` and then `npm run dev` in the repository root. No API server or MongoDB setup is needed. If Vite assigns a different port, use the URL it prints.

## Walkthrough

To try both sides of a classroom, use two accounts in separate browser profiles. Use sample coursework and avoid personal student records on the public demo.

1. **Create a class.** Register as a teacher, open the [teacher dashboard](https://class-project-swart.vercel.app/teacher/dashboard) and select **Create Class**. Copy the class code.
2. **Join the class.** Register as a student with a different email. From the [student dashboard](https://class-project-swart.vercel.app/student/dashboard), open **My Classes** and enter the code.
3. **Share coursework.** As the teacher, upload a PDF and create an assignment for the class. As the student, open **Study materials** and **Assignments** to find them.
4. **Review the submission.** Submit a file from the student account, then open **View Submissions** from the teacher account.
5. **Check attendance.** Mark attendance as the teacher and review the record from the student account.

Dashboard links require sign-in with the matching role.

| Area | Teacher | Student |
| --- | --- | --- |
| Classes | Create and manage classes | Join with a code and view enrolled classes |
| Materials | Upload learning resources | Browse and download class files |
| Assignments | Set work, review submissions and give feedback | View assignments and submit files |
| Attendance | Record attendance by class | Review personal attendance |
| Announcements | Publish updates | Read updates |
| Live sessions | Open a Jitsi Meet room | Join the corresponding room |

### Current limitations

- Live video uses an embedded Jitsi Meet room. The separate classroom chat uses sample messages and local state.
- Some dashboard summaries use static text. Open the dedicated class and assignment pages for current records.
- The profile page displays the signed-in user's name, role and email. Profile editing is not implemented.
- Uploads are served publicly under `/uploads`. Anyone with a file URL can open it. Use non-sensitive sample files.

## Local setup

Install **Git**, **Node.js 22.12+** and **npm**. For the full app with accounts and saved coursework, use a running local MongoDB instance or a MongoDB Atlas database.

### 1. Clone and install

```bash
git clone https://github.com/Shubhamkumar-0/Class-project-.git
cd Class-project-
npm ci
npm --prefix backend ci
```

The repository root contains the Vite frontend. The API has its own package manifest and lockfile in [backend](backend/).

### 2. Configure the backend

Create `backend/.env` with the following values for local development.

```dotenv
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/remote_classroom
JWT_SECRET=replace_with_a_random_secret
```

Generate a secret locally and paste the output in place of the placeholder.

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

For Atlas, replace `MONGO_URI` with your database connection string, including the intended database name. Keep database credentials and JWT secrets out of Git and frontend environment variables.

### 3. Start both services

Open two terminals at the repository root.

| Terminal | Command | Expected result |
| --- | --- | --- |
| API | `npm --prefix backend run dev` | MongoDB connects, then the API listens on port 5000 |
| Frontend | `npm run dev` | Vite prints the local website URL |

Open [the local API](http://localhost:5000/) and check for `API is running...`. Then open [the local website](http://localhost:5173/) or the URL printed by Vite.

### 4. Verify your setup

Register a test account, refresh the dashboard and open **Profile**. Confirm that the account details remain visible after refresh. Sign out and sign back in.

| Command from repository root | Purpose |
| --- | --- |
| `npm run lint` | Run ESLint |
| `npm run build` | Create the production frontend in `dist/` |
| `npm run preview` | Serve the built frontend locally |
| `npm --prefix backend start` | Run the API without the development watcher |

## Configuration

| Variable | Set in | Purpose |
| --- | --- | --- |
| `MONGO_URI` | Backend | Selects the database used for accounts and classroom records |
| `JWT_SECRET` | Backend | Signs and verifies login tokens. Keep it stable across restarts |
| `PORT` | Backend | Defaults to `5000` locally. Use the host-provided port on Render |
| `NODE_ENV` | Backend | Use `production` on Render to skip the local DNS override |
| `VITE_API_URL` | Frontend, optional | API origin without `/api`, for example `https://class-project-rbe0.onrender.com` |

**Development.** Leave `VITE_API_URL` unset to use the [Vite proxy](vite.config.js). It forwards `/api` and `/uploads` to `http://localhost:5000`. If you change the backend port, update both proxy targets.

**Production.** The [API configuration](src/api/config.js) defaults to the Render service linked above. A local production preview also uses this default. To preview against your own API, set `VITE_API_URL` before building and allow the preview origin in the backend CORS configuration.

**Accounts.** Local and deployed accounts are separate when the backends use different databases. A registration in one database does not automatically appear in the other.

## Deployment

| Service | Root directory | Install or build | Start or output |
| --- | --- | --- | --- |
| Vercel · React frontend | Repository root | `npm ci`, then `npm run build` | `dist` |
| Render · Express API | `backend` | `npm ci` | `npm start` |
| MongoDB Atlas | Managed database | Set the backend's `MONGO_URI` | Allow connections from the backend environment |

1. Configure the backend variables on Render. Verify that the API root responds after MongoDB connects.
2. If using a different frontend domain, add its exact origin to the CORS list in [server.js](backend/server.js).
3. Set the API origin in Vercel if it differs from the default. Rebuild after changing frontend variables.
4. Keep [vercel.json](vercel.json) at the repository root so refreshing a React Router page loads the app.
5. Test registration, login, dashboard refresh and a sample file download on the deployed site.

> **File storage**
>
> Multer saves files to `backend/uploads/` with a 50 MiB per-file limit. MongoDB stores file references. Use persistent storage if files must survive service replacement, and restrict downloads before handling private coursework.

## API reference

The Express API uses the `/api` prefix. For protected requests, send `Authorization: Bearer <token>` using the token returned by login or registration.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register` | Register with name, email, password and role |
| POST | `/api/auth/login` | Sign in with email and password |
| GET | `/api/auth/me` | Read the current account |
| GET | `/api/teacher/dashboard` or `/api/student/dashboard` | Load dashboard statistics |
| POST | `/api/classes` | Create a class |
| POST | `/api/student/join` | Join using `classCode` |
| GET, POST | `/api/materials/:classId` | List or upload class materials |
| POST | `/api/assignments` | Create an assignment |
| POST | `/api/assignments/:id/submit` | Submit an assignment file |
| GET | `/api/assignments/:id/submissions` | List submissions |
| POST | `/api/attendance` | Record attendance |
| GET | `/api/attendance/student` | Read student attendance |
| GET, POST | `/api/announcements` | Read or publish announcements |

Replace `:id` and `:classId` with actual record IDs. For uploads, use `multipart/form-data` with the file field named `file`. See [all route definitions](backend/routes/) and [upload rules](backend/middleware/uploadMiddleware.js).

## Code guide

| Location | What to look for |
| --- | --- |
| [App.jsx](src/App.jsx) | React Router routes and role-based page access |
| [Pages](src/pages/) · [Components](src/components/) | Student and teacher screens, shared navigation, forms and cards |
| [Auth context](src/contexts/) · [API client](src/api/client.js) | Session restoration, Axios requests and retries |
| [Server](backend/server.js) · [Database](backend/config/db.js) | Express startup, CORS and MongoDB connection |
| [Controllers](backend/controllers/) · [Models](backend/models/) | Request handlers and Mongoose schemas |
| [Middleware](backend/middleware/) | Token verification and file uploads |

The frontend uses React 19, Vite 7, React Router, Tailwind CSS, Radix UI and Lucide icons. The backend uses Node.js, Express 5, Mongoose, bcryptjs, JSON Web Tokens and Multer.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| Login works locally but fails online | Check the deployed API status and confirm the account exists in the intended database |
| API returns 503 | Check Render service status and startup logs. Wait for the API root to respond before retrying |
| Local requests fail | Check that MongoDB is running, the backend is listening on port 5000 and Vite is using the intended API |
| Browser reports a CORS error | Compare the exact frontend origin, including its port, with the backend allowlist |
| A dashboard URL returns 404 on refresh | Check the Vercel rewrite and confirm the route exists in React Router |
| Upload fails or a download disappears | Check file size, type, the uploads directory and storage persistence |

---

**Shubham Kumar** · B.Tech, Computer Science & Engineering · MERN Stack Developer

[GitHub profile](https://github.com/Shubhamkumar-0) · [Source code](https://github.com/Shubhamkumar-0/Class-project-) · [Report an issue](https://github.com/Shubhamkumar-0/Class-project-/issues)
