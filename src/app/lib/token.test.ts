import { tokenStorage } from '@/app/lib/token';

beforeEach(() => {
  localStorage.clear();
});

describe('tokenStorage', () => {
  describe('set + get', () => {
    it('stores a token and retrieves it', () => {
      tokenStorage.set('abc123');
      expect(tokenStorage.get()).toBe('abc123');
    });

    it('overwrites an existing token when set is called again', () => {
      tokenStorage.set('first-token');
      tokenStorage.set('second-token');
      expect(tokenStorage.get()).toBe('second-token');
    });
  });

  describe('get', () => {
    it('returns null when nothing has been stored yet', () => {
      expect(tokenStorage.get()).toBeNull();
    });
  });

  describe('remove', () => {
    it('clears the token so get returns null afterwards', () => {
      tokenStorage.set('to-be-removed');
      tokenStorage.remove();
      expect(tokenStorage.get()).toBeNull();
    });

    it('does not throw when called with no token present', () => {
      expect(() => tokenStorage.remove()).not.toThrow();
    });
  });

  describe('localStorage key isolation', () => {
    it('uses the key "auth_token" and does not bleed into other keys', () => {
      localStorage.setItem('some_other_key', 'unrelated');
      tokenStorage.set('my-token');

      expect(localStorage.getItem('some_other_key')).toBe('unrelated');
      expect(localStorage.getItem('auth_token')).toBe('my-token');
    });
  });
});