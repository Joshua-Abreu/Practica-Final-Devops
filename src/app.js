const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send('<h1>Hola Mundo!</h1><p>Desplegado con GitHub Actions, Docker Hub y Render.</p>');
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

module.exports = app;
