const express = require('express');
const { renderHomePage } = require('./page');

const app = express();

app.get('/', (req, res) => {
  res.send(renderHomePage(process.env.GIT_SHA));
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

module.exports = app;
