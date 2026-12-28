# Experiment 12: Student Management System Using MERN, Docker and Render *(Value Added)*

- **Course Outcome:** CO5
- **Knowledge Level:** K6

## Aim
To build a full-stack Student Management System using **React (Vite)**, **Express.js**, and **MongoDB (Mongoose)**, containerize both backend and frontend with **Docker**, and prepare a **Render** deployment blueprint (`render.yaml`).

## Architecture
```text
Experiment-12-MERN-Student-System/
├── backend/
│   ├── models/Student.js
│   ├── .dockerignore
│   ├── .env.example
│   ├── Dockerfile
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── StudentForm.jsx
│   │   │   └── StudentList.jsx
│   │   ├── services/studentService.js
│   │   ├── App.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .dockerignore
│   ├── .env.example
│   ├── Dockerfile
│   ├── index.html
│   ├── nginx.conf
│   ├── package.json
│   └── vite.config.js
├── docker-compose.yml
├── render.yaml
└── README.md
```

## API Endpoints
| Method | Endpoint | Description | Status |
| :--- | :--- | :--- | :---: |
| `GET` | `/health` | Health check (`{ "status": "ok" }`) | `200 OK` |
| `GET` | `/api/students` | Retrieve all students | `200 OK` |
| `POST` | `/api/students` | Create a new student | `201 Created` |
| `PUT` | `/api/students/:id` | Update a student | `200 OK` |
| `DELETE` | `/api/students/:id` | Delete a student | `200 OK` |

## Steps to Run Locally
### 1. Backend
```bash
cd Experiment-12-MERN-Student-System/backend
cp .env.example .env
npm install
node server.js
```
### 2. Frontend
```bash
cd Experiment-12-MERN-Student-System/frontend
cp .env.example .env
npm install
npm run dev
```
Open `http://localhost:5173`.

## Steps to Run with Docker Compose
```bash
cd Experiment-12-MERN-Student-System
docker compose up --build
```

## Steps to Deploy on Render
1. Ensure MongoDB Atlas cluster is created and note its `MONGODB_URI`.
2. In Render, choose **New -> Blueprint** and connect this GitHub repo (uses `render.yaml`), OR create two services manually:
   - **Web Service** (`backend/`): set `PORT`, `MONGODB_URI`, and `CLIENT_ORIGIN`.
   - **Static Site** (`frontend/`): build command `npm ci && npm run build`, publish dir `dist`, set `VITE_API_BASE_URL` to the deployed backend URL.
3. Verify `/health`, add a student on the deployed site, and refresh to confirm persistence in MongoDB Atlas.

## Deployment Note
Docker Desktop and Render account credentials are not configured in this local environment. The full MERN application was built (`vite build`), run locally against MongoDB v9.0.2, and verified in a real browser UI + API test suite (screenshots below). The `Dockerfile`s, `docker-compose.yml`, and `render.yaml` are ready to execute/deploy directly.

## Output Screenshots
![API & Build Verification](../output/Experiment-12.png)
![Student Management System UI](../output/Experiment-12-UI.png)
