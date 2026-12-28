# Experiment 05: Implementing GET, POST, PUT and DELETE Routes in Node.js

- **Course Outcome:** CO3
- **Knowledge Level:** K3

## Aim
To implement REST-style in-memory CRUD routes (`GET`, `POST`, `PUT`, `DELETE`) using Node.js built-in `http` module with JSON request body parsing, input validation, and appropriate HTTP status codes (`200`, `201`, `400`, `404`).

## Files
- `server.js` — Native HTTP server with in-memory `students` array and CRUD route handlers.
- `package.json` — Project metadata and start script.

## Endpoints
| Method | Route | Description | Status |
| :--- | :--- | :--- | :---: |
| `GET` | `/students` | Retrieve all students | `200 OK` |
| `POST` | `/students` | Create a new student (`name`, `age`) | `201 Created` |
| `PUT` | `/students/:id` | Update student by numeric ID | `200 OK` / `404` |
| `DELETE` | `/students/:id` | Delete student by numeric ID | `200 OK` / `404` |

> **Note:** In-memory records reset when the server restarts.

## Steps to Run
```bash
cd Experiment-05-CRUD-Routes
node server.js
```
Test the endpoints in Postman (Body -> raw -> JSON) or with `curl`.

## Result
Successfully tested all four HTTP methods (`GET`, `POST`, `PUT`, `DELETE`), invalid JSON handling (`400`), missing student handling (`404`), and unknown route handling (`404`).

## Output Screenshots
![GET](../output/Experiment-05-GET.png)
![POST](../output/Experiment-05-POST.png)
![PUT](../output/Experiment-05-PUT.png)
![DELETE](../output/Experiment-05-DELETE.png)
