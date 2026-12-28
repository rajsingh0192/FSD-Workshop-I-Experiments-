# Experiment 11: Dockerizing a Node.js and MongoDB Application *(Value Added)*

- **Course Outcome:** CO5
- **Knowledge Level:** K6

## Aim
To write a `Dockerfile` (and `.dockerignore` + `docker-compose.yml`) for a Node.js + MongoDB Student API, build a Docker image, run the container locally with runtime environment variables, and verify the API endpoints.

## Files
- `Dockerfile` — Builds the Node.js 22 Alpine container image using `npm ci --omit=dev`.
- `.dockerignore` — Excludes `node_modules`, `.env`, `.git`, and logs from the build context.
- `docker-compose.yml` — Runs the `api` and `mongo:7` containers together on a shared network.
- `server.js`, `models/Student.js` — Express + Mongoose Student API (`GET /`, `GET /health`, `GET /students`, `POST /students`).
- `.env.example` — Template for `PORT` and `MONGODB_URI`.

## Steps to Build & Run with Docker
```bash
cd Experiment-11-Docker

# Option 1: Single container (connects to MongoDB running on host or Atlas)
docker build -t fsd-student-api .
docker run --name student-api -p 3000:3000 -e PORT=3000 -e MONGODB_URI="mongodb://host.docker.internal:27017/studentDB" fsd-student-api

# Inspect container & logs
docker ps
docker logs student-api

# Cleanup
docker stop student-api
docker rm student-api

# Option 2: Multi-container stack with Docker Compose
docker compose up --build
```

## Security Note
Never hardcode real database URIs or credentials inside `Dockerfile` or commit `.env` to Git. Always pass secrets at runtime via `-e` or `--env-file`.

## Local Verification Note
Docker Desktop is not installed on the current workstation, so `docker build` / `docker run` could not be executed here. The `Dockerfile`, `.dockerignore`, and `docker-compose.yml` are fully configured for immediate execution once Docker Desktop is installed, and the application itself was run and verified locally against MongoDB v9.0.2 (see screenshot below).

## Output Screenshot
![Experiment 11 Output](../output/Experiment-11.png)
