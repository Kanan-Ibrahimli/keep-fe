import { Navigate, Route, Routes } from 'react-router-dom';

import Home from './pages/Home';
import Layout from './components/layout/Layout';
import { ROUTES } from './constants/routes';
import AuthPage from './pages/AuthPage';
import LoginForm from './components/auth/LoginForm';
import RegisterForm from './components/auth/RegisterForm';
import { ProtectedRoute } from './components/ProtectedRoute';
import Content from './pages/Content';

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
    </Routes>
  );
};

export default App;
