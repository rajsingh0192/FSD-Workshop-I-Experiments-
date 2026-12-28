# Experiment 04: Building a Basic GraphQL API

- **Course Outcome:** CO3
- **Knowledge Level:** K3

## Aim
To set up a basic GraphQL API integrated with Express.js (`express-graphql`) with a `Student` schema, resolvers for querying all students and a single student by ID, and an interactive GraphiQL interface.

## Files
- `server.js` — Express + `express-graphql` server with `Student` type and `students` / `student(id)` queries.
- `package.json` — ES module config and dependencies (`express@4`, `graphql@15`, `express-graphql`).

## Steps to Run
```bash
cd Experiment-04-GraphQL-API
npm install
node server.js
```
Open `http://localhost:4000/graphql` in a browser and execute:
```graphql
query {
  students { id name age branch }
}
```
and
```graphql
query {
  student(id: "1") { name branch }
}
```

## Result
Successfully built and tested the GraphQL API on `http://localhost:4000/graphql`. Both the list query and the single-student query returned JSON containing only the requested fields.

## Output Screenshots
![Experiment 04 API Output](../output/Experiment-04.png)
![Experiment 04 GraphiQL](../output/Experiment-04-GraphiQL.png)
