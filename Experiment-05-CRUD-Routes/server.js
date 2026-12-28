const http = require('http');

const PORT = process.env.PORT || 3000;

let students = [
  { id: 1, name: 'Aarav', age: 20 },
];

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data, null, 2));
}

function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk.toString();
    });
    req.on('end', () => {
      if (!body.trim()) {
        return reject(new Error('Request body is required'));
      }
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;
  const method = req.method;

  try {
    // GET /students
    if (method === 'GET' && pathname === '/students') {
      return sendJson(res, 200, students);
    }

    // POST /students
    if (method === 'POST' && pathname === '/students') {
      let data;
      try {
        data = await parseJsonBody(req);
      } catch (err) {
        return sendJson(res, 400, { error: err.message });
      }

      if (!data.name || typeof data.name !== 'string' || typeof data.age !== 'number' || data.age <= 0) {
        return sendJson(res, 400, { error: 'Valid name (string) and age (positive number) are required' });
      }

      const newStudent = {
        id: Date.now(),
        name: data.name.trim(),
        age: data.age,
      };
      students.push(newStudent);
      return sendJson(res, 201, newStudent);
    }

    // Match /students/:id
    const idMatch = pathname.match(/^\/students\/(\d+)$/);
    if (idMatch) {
      const id = Number(idMatch[1]);
      const index = students.findIndex((s) => s.id === id);

      // PUT /students/:id
      if (method === 'PUT') {
        if (index === -1) {
          return sendJson(res, 404, { error: 'Student not found' });
        }
        let data;
        try {
          data = await parseJsonBody(req);
        } catch (err) {
          return sendJson(res, 400, { error: err.message });
        }

        if (data.name !== undefined && (typeof data.name !== 'string' || !data.name.trim())) {
          return sendJson(res, 400, { error: 'name must be a non-empty string' });
        }
        if (data.age !== undefined && (typeof data.age !== 'number' || data.age <= 0)) {
          return sendJson(res, 400, { error: 'age must be a positive number' });
        }

        students[index] = {
          ...students[index],
          ...(data.name !== undefined ? { name: data.name.trim() } : {}),
          ...(data.age !== undefined ? { age: data.age } : {}),
        };
        return sendJson(res, 200, students[index]);
      }

      // DELETE /students/:id
      if (method === 'DELETE') {
        if (index === -1) {
          return sendJson(res, 404, { error: 'Student not found' });
        }
        students.splice(index, 1);
        return sendJson(res, 200, { message: 'Student deleted' });
      }
    }

    // Unrecognized route
    return sendJson(res, 404, { error: 'Route not found' });
  } catch (err) {
    console.error('Server error:', err);
    return sendJson(res, 500, { error: 'Internal server error' });
  }
});

server.listen(PORT, () => {
  console.log(`CRUD HTTP server running at http://localhost:${PORT}`);
});
