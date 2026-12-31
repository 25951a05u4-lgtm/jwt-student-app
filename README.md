# 🔐 Secure Student Management System

A full-stack Student Management System built using **React.js, Node.js, Express.js, and JWT Authentication**. This application provides secure user login and protected student management operations through REST APIs.

## 🌐 Live Application

| Service | Link |
|---|---|
| **Frontend Application** | https://jwt-student-app-2-4214.onrender.com |
| **Backend API** | https://jwt-student-app-1-ifxy.onrender.com |
| **GitHub Repository** | https://github.com/25951a05u4-lgtm/jwt-student-app |
| **Backend Health Check** | https://jwt-student-app-1-ifxy.onrender.com/ |

**Deployment Platform:** Render

## ✨ Features

- 🔑 Secure user authentication using JWT.
- 🔒 Password hashing using bcrypt.
- 👨‍🎓 View student records.
- ➕ Add new students.
- 🗑️ Delete student records.
- 🛡️ Protected REST API endpoints.
- 🔐 Bearer token authentication.
- 🌐 React frontend integrated with Express backend.
- ☁️ Cloud deployment using Render.

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- Axios
- HTML5
- CSS3

### Backend
- Node.js
- Express.js
- JSON Web Token (JWT)
- bcryptjs
- CORS
- dotenv

### Deployment & Version Control
- Git
- GitHub
- Render

## 📂 Project Structure

```text
jwt-student-app/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
└── README.md
```

## 🔑 Demo Login Credentials

| Field | Credentials |
|---|---|
| Username | admin |
| Password | admin123 |

**Note:** These are demonstration credentials. Do not use them for a production application.

## 🔗 API Endpoints

Base URL:

```text
https://jwt-student-app-1-ifxy.onrender.com
```

| HTTP Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `/` | Backend health check | No |
| POST | `/api/login` | User login | No |
| GET | `/api/students` | Retrieve students | Yes |
| POST | `/api/students` | Add a student | Yes |
| DELETE | `/api/students/:id` | Delete a student | Yes |

### Authentication

After successful login, the backend generates a JWT token.

The token must be included in the Authorization header for protected endpoints:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## 🚀 Run the Project Locally

### 1. Clone the repository

```bash
git clone https://github.com/25951a05u4-lgtm/jwt-student-app.git
```

### 2. Navigate to the project

```bash
cd jwt-student-app
```

### 3. Start the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
JWT_SECRET=your_private_secret_key
JWT_EXPIRES_IN=1h
PORT=5000
```

Start the backend:

```bash
node server.js
```

Backend runs at:

```text
http://localhost:5000
```

### 4. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## ☁️ Render Deployment

The application is deployed using Render.

### Backend Deployment

1. Log in to [Render](https://render.com/).
2. Create a new Web Service.
3. Connect the GitHub repository.
4. Set the backend root directory to `backend`.
5. Configure the build command:

```bash
npm install
```

6. Configure the start command:

```bash
node server.js
```

7. Add the following environment variables:

```text
JWT_SECRET=your_private_secret_key
JWT_EXPIRES_IN=1h
```

8. Deploy the backend.

### Frontend Deployment

1. Create a new Static Site in Render.
2. Connect the same GitHub repository.
3. Set the frontend root directory to `frontend`.
4. Set the build command:

```bash
npm install && npm run build
```

5. Set the publish directory:

```text
dist
```

6. Deploy the frontend.

**Note:** Update the backend CORS origin to match your deployed frontend URL.

## 🔒 Security

- Passwords are hashed using bcryptjs.
- JWT tokens are used for authentication.
- Protected routes require valid Bearer tokens.
- Sensitive environment variables are stored separately in `.env`.
- The `.env` file should never be committed to GitHub.

## 👨‍💻 Author

**JWT Student Management System**

Developed using React.js, Node.js, Express.js, and JWT Authentication.

---

⭐ If you find this project useful, consider giving the repository a star!

**Thank you for visiting this project!**
