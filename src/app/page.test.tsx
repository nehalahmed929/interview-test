import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginPage from '@/app/page';
import { tokenStorage } from '@/app/lib/token';

const mockPush    = jest.fn();
const mockReplace = jest.fn();

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: mockPush, replace: mockReplace }),
}));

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
  mockedToken.mockReturnValue(null); 
  global.fetch = jest.fn();
});

describe('LoginPage', () => {
  describe('rendering', () => {
    it('shows the heading, username field, password field and submit button', () => {
      render(<LoginPage />);

      expect(screen.getByRole('heading', { name: /welcome back/i })).toBeInTheDocument();
      expect(screen.getByLabelText(/username/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
    });

    it('shows the demo credentials hint', () => {
      render(<LoginPage />);
      expect(screen.getByText(/demo credentials/i)).toBeInTheDocument();
    });
  });

  describe('already authenticated', () => {
    it('redirects to /profile if a token already exists', () => {
      mockedToken.mockReturnValue('123');
      render(<LoginPage />);
      expect(mockReplace).toHaveBeenCalledWith('/profile');
    });
  });

  describe('client-side validation', () => {
    it('shows an error when submitting with empty username', async () => {
      render(<LoginPage />);

      fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

      expect(await screen.findByText(/username is required/i)).toBeInTheDocument();
    });

    it('shows an error when submitting with empty password', async () => {
      render(<LoginPage />);
      await userEvent.type(screen.getByLabelText(/username/i), 'admin');

      fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

      expect(await screen.findByText(/password is required/i)).toBeInTheDocument();
    });

    it('does not call the API when fields are empty', async () => {
      render(<LoginPage />);
      fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

      expect(global.fetch).not.toHaveBeenCalled();
    });

    it('clears the username error once the user starts typing', async () => {
      render(<LoginPage />);
      fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

      await screen.findByText(/username is required/i);

      await userEvent.type(screen.getByLabelText(/username/i), 'a');

      expect(screen.queryByText(/username is required/i)).not.toBeInTheDocument();
    });
  });

  describe('successful login', () => {
    it('saves the token and redirects to /profile', async () => {
      (global.fetch as jest.Mock).mockResolvedValue({
        ok:   true,
        json: async () => ({ token: '123' }),
      });

      render(<LoginPage />);
      await userEvent.type(screen.getByLabelText(/username/i), 'admin');
      await userEvent.type(screen.getByLabelText(/password/i), 'password');
      fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

      await waitFor(() => {
        expect(tokenStorage.set).toHaveBeenCalledWith('123');
        expect(mockPush).toHaveBeenCalledWith('/profile');
      });
    });
  });

  describe('failed login', () => {
    it('shows the error message returned by the API', async () => {
      (global.fetch as jest.Mock).mockResolvedValue({
        ok:   false,
        json: async () => ({ message: 'Invalid username or password.' }),
      });

      render(<LoginPage />);
      await userEvent.type(screen.getByLabelText(/username/i), 'admin');
      await userEvent.type(screen.getByLabelText(/password/i), 'wrongpass');
      fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

      expect(await screen.findByRole('alert')).toHaveTextContent(
        'Invalid username or password.'
      );
    });

    it('shows a generic message when the network is down', async () => {
      (global.fetch as jest.Mock).mockRejectedValue(new Error('Failed to fetch'));

      render(<LoginPage />);
      await userEvent.type(screen.getByLabelText(/username/i), 'admin');
      await userEvent.type(screen.getByLabelText(/password/i), 'password');
      fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

      expect(await screen.findByRole('alert')).toHaveTextContent(
        /network error/i
      );
    });

    it('does not redirect when login fails', async () => {
      (global.fetch as jest.Mock).mockResolvedValue({
        ok:   false,
        json: async () => ({ message: 'Invalid username or password.' }),
      });

      render(<LoginPage />);
      await userEvent.type(screen.getByLabelText(/username/i), 'admin');
      await userEvent.type(screen.getByLabelText(/password/i), 'wrong');
      fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

      await screen.findByRole('alert');
      expect(mockPush).not.toHaveBeenCalled();
    });
  });
});