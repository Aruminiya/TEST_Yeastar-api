import http from 'http';

const MONITOR_PORT = 8080;

const server = http.createServer((req, res) => {
  let body = '';

  req.on('data', chunk => { body += chunk; });

  req.on('end', () => {
    res.writeHead(200, { 'Connection': 'close', 'Content-Type': 'text/plain' });
    res.end();

    if (!body) return;

    console.log(`\n[${new Date().toLocaleTimeString()}] Received event:`);
    console.log(body);

    // TODO: Add Yeastar API event handling logic here
  });
});

server.listen(MONITOR_PORT, () => {
  console.log(`Server started on port ${MONITOR_PORT}`);
});
