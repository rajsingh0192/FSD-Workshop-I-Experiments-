# Experiment 06: Express Server Serving Separate HTML Pages

- **Course Outcome:** CO3
- **Knowledge Level:** K3

## Aim
To create an Express.js server that reads and serves separate HTML files for `/`, `/about`, and `/contact` asynchronously using the Node.js `fs/promises` module, and returns a `404` status for unknown routes.

## Files
- `server.js` — Express application with route handlers and 404 middleware.
- `public/index.html` — Home page served on `/`.
- `public/about.html` — About page served on `/about`.
- `public/contact.html` — Contact page served on `/contact`.
- `package.json` — ES module configuration and `express` dependency.

## Steps to Run
```bash
cd Experiment-06-Express-HTML-Pages
npm install
node server.js
```
Visit `http://localhost:3000/`, `http://localhost:3000/about`, `http://localhost:3000/contact`, and an unknown route like `http://localhost:3000/services`.

## Result
Successfully served `index.html`, `about.html`, and `contact.html` with `200 OK` and `text/html` content type, and returned `404 Not Found` (`Page not found`) for `/services`.

## Output Screenshots
![Route Verification](../output/Experiment-06.png)
![Home Page](../output/Experiment-06-Home.png)
![About Page](../output/Experiment-06-About.png)
![Contact Page](../output/Experiment-06-Contact.png)
