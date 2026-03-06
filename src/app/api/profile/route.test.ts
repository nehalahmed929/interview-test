import { GET } from '@/app/api/profile/route';
import { NextRequest } from 'next/server';

function makeRequest(authHeader?: string): NextRequest {
  const headers: Record<string, string> = {};
  if (authHeader) headers['Authorization'] = authHeader;

  return new NextRequest('http://localhost/api/profile', { headers });
}

describe('GET /api/profile', () => {
  describe('successful fetch', () => {
    it('returns the user profile for a valid token', async () => {
      const res  = await GET(makeRequest('Bearer 123'));
      const data = await res.json();

      expect(res.status).toBe(200);
      expect(data.user).toMatchObject({
        name:  'Alex Morgan',
        email: 'alex.morgan@example.com',
        role:  'Frontend Engineer',
      });
    });

    it('includes a joinedAt date in the response', async () => {
      const res  = await GET(makeRequest('Bearer 123'));
      const data = await res.json();

      expect(data.user.joinedAt).toBeDefined();
      // Make sure it's a parseable date string, not garbage
      expect(new Date(data.user.joinedAt).toString()).not.toBe('Invalid Date');
    });
  });

  describe('invalid token', () => {
    it('returns 403 when the token is wrong', async () => {
      const res  = await GET(makeRequest('Bearer wrong-token'));
      const data = await res.json();

      expect(res.status).toBe(403);
      expect(data.message).toBe('Invalid or expired token.');
    });

    it('returns 403 for an empty Bearer value', async () => {
      const res = await GET(makeRequest('Bearer '));

      expect(res.status).toBe(403);
    });
  });

  describe('missing authorization', () => {
    it('returns 401 when no Authorization header is sent', async () => {
      const res  = await GET(makeRequest());
      const data = await res.json();

      expect(res.status).toBe(401);
      expect(data.message).toBe('Authorization header missing.');
    });

    it('returns 401 when the header has no Bearer prefix', async () => {
      // Some clients send a raw token without the Bearer scheme
      const res = await GET(makeRequest('123'));

      expect(res.status).toBe(401);
    });
  });
});