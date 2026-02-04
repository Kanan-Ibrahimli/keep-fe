import { ROUTES } from '../constants/routes';
import { useNavigate } from 'react-router-dom';
import { useUserId } from '../hooks/useUserId';
import { useEffect, type ReactNode } from 'react';

interface IProtectedRoute {
  children: ReactNode;
}

export const ProtectedRoute = ({ children }: IProtectedRoute) => {
  const navigate = useNavigate();
  const userId = useUserId();

  useEffect(() => {
    if (!userId) {
      navigate(ROUTES.LOGIN);
    }
  }, [userId, navigate]);
  if (!userId) {
    return null;
  }

  return children;
};
