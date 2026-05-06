import http from 'http';
import fs from 'fs';
import querystring from 'querystring';

const PORT = 3000;

const server = http.createServer((req, res) => {

  // ✅ Serve CSS
  if (req.url === '/style.css') {
    fs.readFile('style.css', (err, data) => {
      res.writeHead(200, { 'Content-Type': 'text/css' });
      res.end(data);
    });
  }

  // ✅ Home page (ONE FORM)
  else if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html' });

    res.end(`
      <html>
      <head>
        <title>User Form</title>
        <link rel="stylesheet" href="/style.css">
      </head>

      <body>
        <div class="container">
          <h2>User Form</h2>

          <form id="userForm">
            <input type="text" name="name" placeholder="Name" required>
            <input type="number" name="age" placeholder="Age" required>
            <input type="email" name="email" placeholder="Email" required>
            <input type="text" name="city" placeholder="City" required>
            <input type="text" name="department" placeholder="Department" required>

            <button type="button" class="get-btn" onclick="submitGet()">Submit (GET)</button>
            <button type="button" class="post-btn" onclick="submitPost()">Submit (POST)</button>
          </form>
        </div>

        <script>
          function submitGet() {
            const form = document.getElementById("userForm");
            form.method = "GET";
            form.action = "/get";
            form.submit();
          }

          function submitPost() {
            const form = document.getElementById("userForm");
            form.method = "POST";
            form.action = "/post";
            form.submit();
          }
        </script>
      </body>
      </html>
    `);
  }

  // ✅ GET handler
  else if (req.method === 'GET' && req.url.startsWith('/get')) {
    const query = querystring.parse(req.url.split('?')[1]);

    res.writeHead(200, { 'Content-Type': 'text/html' });

    res.end(`
      <link rel="stylesheet" href="/style.css">
      <div class="container">
        <h2>GET Data Received</h2>
        <p>Name: ${query.name}</p>
        <p>Age: ${query.age}</p>
        <p>Email: ${query.email}</p>
        <p>City: ${query.city}</p>
        <p>Department: ${query.department}</p>
        <a href="/">Go Back</a>
      </div>
    `);
  }

  // ✅ POST handler
  else if (req.method === 'POST' && req.url === '/post') {
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      const data = querystring.parse(body);

      res.writeHead(200, { 'Content-Type': 'text/html' });

      res.end(`
        <link rel="stylesheet" href="/style.css">
        <div class="container">
          <h2>POST Data Received</h2>
          <p>Name: ${data.name}</p>
          <p>Age: ${data.age}</p>
          <p>Email: ${data.email}</p>
          <p>City: ${data.city}</p>
          <p>Department: ${data.department}</p>
          <a href="/">Go Back</a>
        </div>
      `);
    });
  }

  else {
    res.writeHead(404);
    res.end("Page not found");
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});