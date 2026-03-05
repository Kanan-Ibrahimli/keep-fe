import { useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Layout from './components/layout/Layout';
import { ROUTES } from './constants/routes';
import AuthPage from './pages/AuthPage';
import LoginForm from './components/auth/LoginForm';
import RegisterForm from './components/auth/RegisterForm';
import { ProtectedRoute } from './components/ProtectedRoute';
import DashboardLayout from './components/dashboard/DashboardLayout';
import { refreshAccessToken } from './lib/auth';
import { setAuth, clearAuth } from './redux/authSlice';

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const res = await refreshAccessToken();
        dispatch(setAuth({ token: res.data.accessToken, user: res.data.user }));
        console.log(res.data)
      } catch {
        dispatch(clearAuth());
      }
    };

    restoreSession();
  }, [dispatch]);

  return (
    <Routes>
      <Route path={ROUTES.HOME} element={<Layout />}>
        <Route index element={<Home />} />
      </Route>

      <Route path={ROUTES.AUTH} element={<AuthPage />}>
        <Route index element={<Navigate to={ROUTES.LOGIN} />} />
        <Route path="login" element={<LoginForm />} />
        <Route path="register" element={<RegisterForm />} />
      </Route>

      <Route
        path="/app"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;
