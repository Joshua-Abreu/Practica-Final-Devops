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

describe('Pagina principal', () => {
  const original = process.env.GIT_SHA;
  afterEach(() => {
    if (original === undefined) delete process.env.GIT_SHA;
    else process.env.GIT_SHA = original;
  });

  test('muestra el commit desplegado (7 caracteres)', async () => {
    process.env.GIT_SHA = 'abcdef1234567890';
    const res = await request(app).get('/');
    expect(res.text).toContain('abcdef1');
    expect(res.text).not.toContain('abcdef12');
  });
});
