import { POST } from '@/app/api/login/route';
import { NextRequest } from 'next/server';

// Helper — builds a NextRequest with a JSON body so tests stay readable
function makeRequest(body: Record<string, unknown>): NextRequest {
  return new NextRequest('http://localhost/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

describe('POST /api/login', () => {
  describe('successful login', () => {
    it('returns a token when credentials are correct', async () => {
      const res = await POST(makeRequest({ username: 'admin', password: 'password' }));
      const data = await res.json();

      expect(res.status).toBe(200);
      expect(data.token).toBe('123');
    });
  });

  describe('invalid credentials', () => {
    it('rejects a wrong password with 401', async () => {
      const res = await POST(makeRequest({ username: 'admin', password: 'wrongpass' }));
      const data = await res.json();

      expect(res.status).toBe(401);
      expect(data.message).toBe('Invalid username or password.');
    });

    it('rejects a wrong username with 401', async () => {
      const res = await POST(makeRequest({ username: 'nobody', password: 'password' }));

      expect(res.status).toBe(401);
    });

    it('rejects when both username and password are wrong', async () => {
      const res = await POST(makeRequest({ username: 'hacker', password: 'letmein' }));

      expect(res.status).toBe(401);
    });
  });

  describe('missing fields', () => {
    it('returns 400 when username is missing', async () => {
      const res  = await POST(makeRequest({ password: 'password' }));
      const data = await res.json();

      expect(res.status).toBe(400);
      expect(data.message).toBe('Username and password are required.');
    });

    it('returns 400 when password is missing', async () => {
      const res  = await POST(makeRequest({ username: 'admin' }));
      const data = await res.json();

      expect(res.status).toBe(400);
      expect(data.message).toBe('Username and password are required.');
    });

    it('returns 400 when the body is completely empty', async () => {
      const res = await POST(makeRequest({}));

      expect(res.status).toBe(400);
    });
  });

  describe('malformed request', () => {
    it('returns 400 when body is not valid JSON', async () => {
      const req = new NextRequest('http://localhost/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: 'this is not json',
      });

      const res = await POST(req);
      expect(res.status).toBe(400);
    });
  });
});