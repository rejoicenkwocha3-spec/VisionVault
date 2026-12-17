// Entry file for Hostinger Node.js hosting: `npm run build` first, then start this file.
const { createServer } = require('http');
const next = require('next');
const port = parseInt(process.env.PORT || '3000', 10);
const app = next({ dev: false, hostname: '0.0.0.0', port });
const handle = app.getRequestHandler();
app.prepare().then(() => {
  createServer((req, res) => handle(req, res)).listen(port, () => console.log(`VisionVault ready on :${port}`));
});
