const request = require('supertest');
const app = require('../src/app');

describe('Aplicacion Hola Mundo', () => {
  test('GET / responde 200 con "Hola Mundo"', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain('Hola Mundo');
  });

  test('GET /health responde status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });
});
