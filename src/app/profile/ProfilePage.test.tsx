import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ProfilePage from '@/app/profile/page';
import * as useAuthModule from '@/app/hooks/useAuth';

jest.mock('@/app/_hooks/useAuth');

const mockUseAuth = useAuthModule.useAuth as jest.Mock;

const fakeUser = {
  name:     'Alex Morgan',
  email:    'alex.morgan@example.com',
  role:     'Frontend Engineer',
  joinedAt: '2021-03-15',
};

describe('ProfilePage', () => {
  describe('loading state', () => {
    it('renders a skeleton while the profile is being fetched', () => {
      mockUseAuth.mockReturnValue({ user: null, loading: true, error: null, logout: jest.fn() });

      const { container } = render(<ProfilePage />);

      expect(container.querySelector('[class*="skelAvatar"]')).toBeInTheDocument();
      expect(screen.queryByText('Alex Morgan')).not.toBeInTheDocument();
    });
  });

  describe('error state', () => {
    it('displays the error message and a retry button', () => {
      mockUseAuth.mockReturnValue({
        user:    null,
        loading: false,
        error:   'Failed to load profile. Please try again.',
        logout:  jest.fn(),
      });

      render(<ProfilePage />);

      expect(screen.getByText(/failed to load profile/i)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /try again/i })).toBeInTheDocument();
    });
  });

  describe('authenticated view', () => {
    beforeEach(() => {
      mockUseAuth.mockReturnValue({
        user:    fakeUser,
        loading: false,
        error:   null,
        logout:  jest.fn(),
      });
    });

    it('displays the user name and role', () => {
      render(<ProfilePage />);

      expect(screen.getByRole('heading', { name: 'Alex Morgan' })).toBeInTheDocument();
      expect(screen.getByText('Frontend Engineer')).toBeInTheDocument();
    });

    it('renders the email as a mailto link', () => {
      render(<ProfilePage />);

      const link = screen.getByRole('link', { name: fakeUser.email });
      expect(link).toHaveAttribute('href', `mailto:${fakeUser.email}`);
    });

    it('shows a human-readable joined date', () => {
      render(<ProfilePage />);
      expect(screen.getByText(/march/i)).toBeInTheDocument();
    });

    it('displays the first letter of the name as the avatar', () => {
      render(<ProfilePage />);
      expect(screen.getByLabelText(`Avatar for ${fakeUser.name}`)).toHaveTextContent('A');
    });

    it('shows a Sign out button', () => {
      render(<ProfilePage />);
      expect(screen.getByRole('button', { name: /sign out/i })).toBeInTheDocument();
    });

    it('calls logout when the Sign out button is clicked', async () => {
      const mockLogout = jest.fn();
      mockUseAuth.mockReturnValue({ user: fakeUser, loading: false, error: null, logout: mockLogout });

      render(<ProfilePage />);
      fireEvent.click(screen.getByRole('button', { name: /sign out/i }));

      await waitFor(() => expect(mockLogout).toHaveBeenCalledTimes(1));
    });
  });

  describe('redirect state', () => {
    it('renders nothing while a redirect is in progress', () => {
      mockUseAuth.mockReturnValue({ user: null, loading: false, error: null, logout: jest.fn() });

      const { container } = render(<ProfilePage />);
      expect(container).toBeEmptyDOMElement();
    });
  });
});