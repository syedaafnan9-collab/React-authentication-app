# React Authentication App

A full-stack authentication application built using React.js, Node.js, Express.js, and MongoDB. This project allows users to create an account, log in securely, and access their profile using JWT-based authentication.

## 🚀 Live Demo

- **Frontend:** [https://6b1d50e00adf819c9af14f74--authentication-reactt.netlify.app/]
- **Backend:** [https://react-authentication-app.onrender.com]

## ✨ Features

- User Registration
- User Login
- Password Hashing using bcrypt
- JWT (JSON Web Token) Authentication
- Protected Profile API
- Token-based authorization
- MongoDB database integration
- REST API integration using Axios
- Environment variable configuration
- Responsive React frontend

## 🛠️ Tech Stack

**Frontend**

- React.js
- JavaScript
- HTML5
- CSS3
- Axios

**Backend**

- Node.js
- Express.js
- MongoDB
- Mongoose
- bcrypt
- JSON Web Token (JWT)
- CORS
- dotenv

**Deployment**

- Netlify – Frontend
- Render – Backend
- MongoDB Atlas – Database

## 📂 Project Structure

```text
React-Authentication-App/
│
├── Backend/
│   ├── config/
│   │   └── db.js
│   ├── controller/
│   │   └── authcontroller.js
│   ├── middleware/
│   │   └── authmiddleware.js
│   ├── model/
│   │   └── userschema.js
│   ├── route/
│   │   └── authroutes.js
│   ├── server.js
│   └── package.json
│
└── react-authentication-app/
    └── react-authentication-app/
        ├── src/
        │   ├── components/
        │   ├── service/
        │   │   └── Api.js
        │   └── App.jsx
        ├── public/
        └── package.json
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/syedaafnan9-collab/React-authentication-app.git
```

### 2. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file inside the Backend folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
node server.js
```

### 3. Frontend Setup

Navigate to the frontend project directory:

```bash
cd react-authentication-app/react-authentication-app/react-authentication
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

## 🔐 Authentication Flow

1. User enters registration details in the React frontend.
2. Axios sends the registration request to the Express backend.
3. Backend validates the details and hashes the password using bcrypt.
4. User information is stored in MongoDB.
5. During login, the backend verifies the password.
6. A JWT token is generated after successful authentication.
7. Protected routes verify the token before providing profile information.

## 🌐 API Endpoints

Method	Complete endpoint	Description
POST	/api/auth/register	Register a new user
POST	/api/auth/login	Login user
GET	/api/auth/profile	Access protected user profile
## 📌 What I Learned

- Building REST APIs using Express.js.
- Connecting MongoDB Atlas with a Node.js backend.
- Implementing password hashing and JWT authentication.
- Connecting React frontend with backend APIs using Axios.
- Managing environment variables.
- Deploying a full-stack application using Netlify and Render.
- Debugging deployment, database connection, and CORS issues.



**Syeda Afnan**

GitHub: (https://github.com/syedaafnan9-collab)
