const http = require('http');
const fs = require('fs/promises');

const server = http.createServer(async (req, res) => {
  if (req.method === 'GET' && req.url === '/read-sequential') {
    const start = Date.now();

    try {
      const a = await fs.readFile('a.txt', 'utf-8');
      const b = await fs.readFile('b.txt', 'utf-8');
      const c = await fs.readFile('c.txt', 'utf-8');

      const combined = a + b + c;
      const elapsedMs = Date.now() - start;

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ combined, elapsedMs }));
    } catch (err) {
      res.writeHead(500);
      res.end('Error');
    }
  } else {
    res.writeHead(404);
    res.end('Not found');
  }
});

server.listen(3000, () => console.log('Sequential server on 3000'));