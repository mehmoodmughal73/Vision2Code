# Vision2Code

Vision2Code is a modern full-stack AI-powered web app that converts image-based resumes into fully responsive HTML & CSS code using OpenAI's GPT-4 Vision API.

## 🚀 Features

- 🧠 Upload any **resume image**
- 🤖 GPT-4 Vision API generates **clean HTML & CSS**
- 🔐 Firebase Email/Password Authentication
- 🌐 Live code preview (iframe)
- 💾 Download generated code as `.html`
- 🐳 Dockerized frontend + backend
- ⚙️ CI/CD ready with Jenkins
- 🧊 FastAPI backend, React + Vite frontend

---

## 📸 Demo

![Vision2Code Screenshot](screenshot.png)

---

## 🛠️ Tech Stack

| Area     | Stack                                 |
|----------|----------------------------------------|
| Frontend | React, Vite, TailwindCSS, Firebase Auth |
| Backend  | FastAPI, OpenAI GPT-4 Vision           |
| DevOps   | Docker, Docker Compose, Jenkins        |

---

## 🧳 Folder Structure
```
vision2code/
├── client/ # Frontend
├── server/ # Backend
├── docker-compose.yml
├── Jenkinsfile
└── README.md
```

## 📦 How to Run (Locally)

```yml
# Step 1: Add your OpenAI API key in server/.env
OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxx

# Step 2: Run with Docker Compose
docker-compose up --build -d

# Frontend: http://localhost:5173
# Backend:  http://localhost:8000/docs
```

## 🔐 Firebase Auth Setup

- Go to Firebase Console
- Create a project
- Enable Email/Password auth
- Add config to frontend in `firebase.js`

```js
const firebaseConfig = {
  apiKey: "your-key",
  authDomain: "your-app.firebaseapp.com",
  ...
};
```

## 🧠 Environment Variables
Create a file at `server/.env`:
```ini
OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxx
```

✅ Make sure `.env` is added to `.gitignore`

## 🔄 CI/CD (Optional)

This project includes a ready-to-use `Jenkinsfile`.\
Just configure the Jenkins pipeline to build using:

```bash
docker-compose up --build -d
```
## 💡 Inspired By

Your creativity + OpenAI GPT-4 Vision API.

## ✨ Author

**Mehmood Ashraf** – DevOps Engineer & Linux Admin 💻

> Project built with ❤️ and coffee ☕
---

### Thanks for reading carefully