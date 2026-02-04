import { ROUTES } from '../constants/routes';
import { type ReactNode } from 'react';
import { getUserToken } from '../lib/cookieService';
import { Navigate } from 'react-router-dom';

interface IProtectedRoute {
  children: ReactNode;
}

export const ProtectedRoute = ({ children }: IProtectedRoute) => {
  const token = getUserToken();

  if (!token) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  return children;
};
