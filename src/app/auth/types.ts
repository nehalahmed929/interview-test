import { ReactNode } from 'react';

export interface AuthCardProps {
  children: ReactNode;
}

export interface UserProfile {
  name: string;
  email: string;
  role: string;
  joinedAt: string;
}

export interface UseAuthReturn {
  user: UserProfile | null;
  loading: boolean;
  error: string | null;
  logout: () => void;
}
