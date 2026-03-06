import { renderHook, waitFor } from '@testing-library/react';
import { useAuth } from '@/app/hooks/useAuth';
import { tokenStorage } from '@/app/lib/token';

// Mock next/navigation so the hook doesn't blow up outside Next.js
const mockReplace = jest.fn();
jest.mock('next/navigation', () => ({
  useRouter: () => ({ replace: mockReplace }),
}));

// We control tokenStorage so tests don't touch real localStorage
jest.mock('@/app/_lib/token', () => ({
  tokenStorage: {
    get:    jest.fn(),
    set:    jest.fn(),
    remove: jest.fn(),
  },
}));

const mockedToken = tokenStorage.get as jest.Mock;

beforeEach(() => {
  jest.clearAllMocks();
  // Reset fetch mock between tests
  global.fetch = jest.fn();
});

describe('useAuth', () => {
  describe('when no token exists in storage', () => {
    it('redirects to the login page immediately', async () => {
      mockedToken.mockReturnValue(null);

      renderHook(() => useAuth());

      await waitFor(() => {
        expect(mockReplace).toHaveBeenCalledWith('/');
      });
    });
  });

  describe('when a valid token is present', () => {
    const fakeUser = {
      name:     'Alex Morgan',
      email:    'alex.morgan@example.com',
      role:     'Frontend Engineer',
      joinedAt: '2021-03-15',
    };

    beforeEach(() => {
      mockedToken.mockReturnValue('123');
      (global.fetch as jest.Mock).mockResolvedValue({
        ok:   true,
        json: async () => ({ user: fakeUser }),
      });
    });

    it('fetches the profile and returns the user', async () => {
      const { result } = renderHook(() => useAuth());

      await waitFor(() => expect(result.current.loading).toBe(false));

      expect(result.current.user).toEqual(fakeUser);
      expect(result.current.error).toBeNull();
    });

    it('calls /api/profile with the Bearer token', async () => {
      renderHook(() => useAuth());

      await waitFor(() => {
        expect(global.fetch).toHaveBeenCalledWith('/api/profile', {
          headers: { Authorization: 'Bearer 123' },
        });
      });
    });
  });

  describe('when the token is invalid (API returns non-ok)', () => {
    it('clears the token and redirects to login', async () => {
      mockedToken.mockReturnValue('bad-token');
      (global.fetch as jest.Mock).mockResolvedValue({ ok: false });

      renderHook(() => useAuth());

      await waitFor(() => {
        expect(tokenStorage.remove).toHaveBeenCalled();
        expect(mockReplace).toHaveBeenCalledWith('/');
      });
    });
  });

  describe('when the network request fails', () => {
    it('sets an error message and does not redirect', async () => {
      mockedToken.mockReturnValue('123');
      (global.fetch as jest.Mock).mockRejectedValue(new Error('Network down'));

      const { result } = renderHook(() => useAuth());

      await waitFor(() => expect(result.current.loading).toBe(false));

      expect(result.current.error).toBe('Failed to load profile. Please try again.');
      expect(mockReplace).not.toHaveBeenCalled();
    });
  });

  describe('logout', () => {
    it('removes the token and redirects to login', async () => {
      mockedToken.mockReturnValue('123');
      (global.fetch as jest.Mock).mockResolvedValue({
        ok:   true,
        json: async () => ({ user: {} }),
      });

      const { result } = renderHook(() => useAuth());
      await waitFor(() => expect(result.current.loading).toBe(false));

      result.current.logout();

      expect(tokenStorage.remove).toHaveBeenCalled();
      expect(mockReplace).toHaveBeenCalledWith('/');
    });
  });
});