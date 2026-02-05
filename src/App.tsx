import { Navigate, Route, Routes } from 'react-router-dom';

import Home from './pages/Home';
import Content from './pages/Content';
import NotFound from './pages/NotFound';
import Layout from './components/layout/Layout';
import { ROUTES } from './constants/routes';
import AuthPage from './pages/AuthPage';
import LoginForm from './components/auth/LoginForm';
import RegisterForm from './components/auth/RegisterForm';
import { ProtectedRoute } from './components/ProtectedRoute';

const App = () => {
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

      <Route path={ROUTES.CONTENT} element={<ProtectedRoute><Content /></ProtectedRoute>} />
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
};

export default App;
