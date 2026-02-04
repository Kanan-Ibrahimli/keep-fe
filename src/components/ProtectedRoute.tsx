import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { ROUTES } from '../constants/routes';

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useSelector((s: any) => s.auth.isAuthenticated);

  if (!isAuthenticated) return <Navigate to={ROUTES.LOGIN} replace />;

  return children;
};
