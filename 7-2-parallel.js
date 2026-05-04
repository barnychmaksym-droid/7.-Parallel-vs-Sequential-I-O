const http = require('http');
const fs = require('fs/promises');

const server = http.createServer(async (req, res) => {
  if (req.method === 'GET' && req.url === '/read-parallel') {
    const start = Date.now();

    try {
      const [a, b, c] = await Promise.all([
        fs.readFile('a.txt', 'utf-8'),
        fs.readFile('b.txt', 'utf-8'),
        fs.readFile('c.txt', 'utf-8'),
      ]);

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

server.listen(3000, () => console.log('Parallel server on 3000'));