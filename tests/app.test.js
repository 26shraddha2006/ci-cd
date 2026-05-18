const request = require('supertest');
const app = require('../src/app');

describe('DevOps Web App', () => {

  // ─── Dashboard (HTML) Tests ──────────────────────────────
  describe('GET /', () => {
    it('should serve the HTML dashboard', async () => {
      const res = await request(app).get('/');
      expect(res.statusCode).toBe(200);
      expect(res.headers['content-type']).toMatch(/html/);
    });
  });

  // ─── API Route Tests ─────────────────────────────────────
  describe('GET /api', () => {
    it('should return 200 and a welcome message', async () => {
      const res = await request(app).get('/api');
      expect(res.statusCode).toBe(200);
      expect(res.body.message).toContain('Welcome');
    });

    it('should return the app version', async () => {
      const res = await request(app).get('/api');
      expect(res.body.version).toBe('1.0.0');
    });

    it('should list available endpoints', async () => {
      const res = await request(app).get('/api');
      expect(res.body.endpoints).toHaveProperty('home');
      expect(res.body.endpoints).toHaveProperty('health');
    });
  });

  // ─── Health Check Route Tests ────────────────────────────
  describe('GET /health', () => {
    it('should return 200 status', async () => {
      const res = await request(app).get('/health');
      expect(res.statusCode).toBe(200);
    });

    it('should return healthy status', async () => {
      const res = await request(app).get('/health');
      expect(res.body.status).toBe('healthy');
    });

    it('should include uptime, timestamp and memory', async () => {
      const res = await request(app).get('/health');
      expect(res.body).toHaveProperty('uptime');
      expect(res.body).toHaveProperty('timestamp');
      expect(res.body).toHaveProperty('memoryUsage');
    });
  });

  // ─── Info Route Tests ────────────────────────────────────
  describe('GET /info', () => {
    it('should return app info', async () => {
      const res = await request(app).get('/info');
      expect(res.statusCode).toBe(200);
      expect(res.body.app).toBe('devops-webapp');
    });
  });

  // ─── 404 Handler Tests ───────────────────────────────────
  describe('GET /nonexistent', () => {
    it('should return 404 for unknown routes', async () => {
      const res = await request(app).get('/this-route-does-not-exist');
      expect(res.statusCode).toBe(404);
      expect(res.body.error).toBe('Not Found');
    });
  });

});
