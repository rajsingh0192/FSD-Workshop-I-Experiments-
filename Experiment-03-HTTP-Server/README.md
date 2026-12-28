# Experiment 03: Creating a Basic HTTP Server Using Node.js

- **Course Outcome:** CO3
- **Knowledge Level:** K3

## Aim
To create a basic HTTP server using Node.js built-in `http.createServer()`, respond with `"Hello World"`, and return appropriate HTTP status code (`200 OK`) and response headers (`Content-Type` and custom `X-Workshop` header).

## Files
- `server.js` — Basic HTTP server listening on port `3000`.
- `package.json` — Project metadata and start script.

## Steps to Run
```bash
cd Experiment-03-HTTP-Server
node server.js
```
Open `http://localhost:3000` in a browser, Postman, or run `curl -i http://localhost:3000`.

## Result
Successfully started the HTTP server on port `3000`. Requests receive status `200 OK`, headers `Content-Type: text/plain; charset=utf-8` and `X-Workshop: FSD-Workshop-I`, and body `Hello World`.

## Output Screenshot
![Experiment 03 Output](../output/Experiment-03.png)
