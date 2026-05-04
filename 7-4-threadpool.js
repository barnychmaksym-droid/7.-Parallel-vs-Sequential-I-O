const http = require('http');
const crypto = require('crypto');

function runTask() {
  return new Promise((resolve) => {
    crypto.pbkdf2('password', 'salt', 100000, 64, 'sha512', () => {
      resolve('done');
    });
  });
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'GET' && req.url === '/threadpool') {
    const start = Date.now();

    try {
      const tasks = await Promise.all(
        Array.from({ length: 8 }, () => runTask())
      );

      const durationMs = Date.now() - start;

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ tasks, durationMs }));
    } catch (err) {
      res.writeHead(500);
      res.end('Error');
    }
  } else {
    res.writeHead(404);
    res.end('Not found');
  }
});

server.listen(3000, () => console.log('Threadpool server on 3000'));