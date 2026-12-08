const express = require('express');
const path = require('path');

const app = express();
app.disable('x-powered-by');
app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.get('/version', (_req, res) =>
  res.json({ version: require('../package.json').version })
);

module.exports = app;
