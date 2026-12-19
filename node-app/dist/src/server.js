const path = require('path');
const env = process.env.NODE_ENV || 'development';
const configDir = process.env.CONFIG_DIR || path.join(__dirname, '..', 'config');
require('dotenv').config({ path: path.join(configDir, '.env.' + env) });

const express = require('express');
const pkg = require('../package.json');

const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`${process.env.APP_NAME} v${pkg.version} running in ${env}`);
});

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    app: process.env.APP_NAME,
    version: pkg.version,
    environment: env,
    logLevel: process.env.LOG_LEVEL
  });
});

app.listen(port, () => {
  console.log(`${process.env.APP_NAME} v${pkg.version} listening on port ${port} (${env})`);
});
