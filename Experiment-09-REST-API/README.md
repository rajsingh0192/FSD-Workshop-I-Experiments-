# Experiment 09: Developing a REST API Using Express and MongoDB

- **Course Outcome:** CO5
- **Knowledge Level:** K6

## Aim
To build a full CRUD REST API using Express.js and MongoDB (via Mongoose) with `POST /students`, `GET /students`, `PUT /students/:id`, and `DELETE /students/:id`, using environment variables (`dotenv`), schema validation, and clean error handling.

## Folder Structure
```text
Experiment-09-REST-API/
├── models/
│   └── Student.js
├── routes/
│   └── studentRoutes.js
├── .env.example
├── package.json
├── README.md
└── server.js
```

## API Endpoints
| Method | Endpoint | Description | Success Status |
| :--- | :--- | :--- | :---: |
| `POST` | `/students` | Add a new student | `201 Created` |
| `GET` | `/students` | List all students | `200 OK` |
| `PUT` | `/students/:id` | Update a student by `_id` | `200 OK` |
| `DELETE` | `/students/:id` | Delete a student by `_id` | `200 OK` |

## Steps to Run
1. Copy `.env.example` to `.env` (never commit `.env`):
   ```bash
   cp .env.example .env
   ```
2. Install packages and start the server:
   ```bash
   npm install
   node server.js
   ```
3. Test all four endpoints with Postman or `curl`.

## Result
Successfully connected Express to MongoDB using Mongoose and verified `POST`, `GET`, `PUT`, and `DELETE` endpoints along with validation (`400`) and invalid/missing ID handling (`400`/`404`).

## Output Screenshots
![POST /students](../output/Experiment-09-POST.png)
![GET /students](../output/Experiment-09-GET.png)
![PUT /students/:id](../output/Experiment-09-PUT.png)
![DELETE /students/:id](../output/Experiment-09-DELETE.png)
