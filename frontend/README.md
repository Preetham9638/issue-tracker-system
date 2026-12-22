# Issue Tracker System

A web-based Issue Tracker System developed to manage, assign, and track software issues efficiently. The application supports user authentication, role-based access, issue management, comments, and dashboard statistics.

## Features

- User registration and login.
- Admin and user roles.
- Create, view, edit, and delete issues.
- Assign issues to registered users.
- Track issue status:
  - Open
  - In Progress
  - Closed
- Add and view comments on issues.
- Dashboard displaying issue statistics.
- Role-based access control.

## Technology Stack

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js

### Database and Authentication
- Supabase
- PostgreSQL
- Supabase Authentication

### Development Tools
- Visual Studio Code
- Postman
- Git and GitHub

## Project Structure

```text
issue-tracker-system/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── index.html
│   ├── dashboard.html
│   ├── style.css
│   ├── script.js
│   └── dashboard.js
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to Backend

```bash
cd issue-tracker-system/backend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the backend folder.

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_publishable_key
PORT=5000
```

### 5. Start the Backend Server

```bash
npm start
```

The backend runs on:

`http://localhost:5000`

### 6. Run the Frontend

Open `frontend/index.html` using a browser or VS Code Live Server.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/users | Get registered users (Admin) |
| POST | /api/issues | Create issue |
| GET | /api/issues | View accessible issues |
| GET | /api/issues/:id | Get issue details |
| PUT | /api/issues/:id | Update issue |
| DELETE | /api/issues/:id | Delete issue |
| PUT | /api/issues/:id/assign | Assign issue |
| POST | /api/comments/:id | Add comment |
| GET | /api/comments/:id | View comments |
| GET | /api/admin/dashboard | Admin dashboard |
| GET | /api/user/dashboard | User dashboard |

Protected endpoints require a valid Supabase access token.

## Deployment

The application is intended to be deployed using:

- Frontend: Vercel or another static hosting platform.
- Backend: Render or another Node.js hosting platform.
- Database and Authentication: Supabase.

Configure the required environment variables on the hosting platforms before deployment.

## Future Enhancements

- Email notifications for assigned issues.
- Advanced issue filtering and searching.
- File attachments.
- Improved dashboard analytics.
- Due dates and issue deadlines.

## Author

Developed as a Full Stack Developer Internship Technical Assignment.