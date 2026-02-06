import { Navigate, Route, Routes } from 'react-router-dom';

import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Layout from './components/layout/Layout';
import { ROUTES } from './constants/routes';
import AuthPage from './pages/AuthPage';
import LoginForm from './components/auth/LoginForm';
import RegisterForm from './components/auth/RegisterForm';
import { ProtectedRoute } from './components/ProtectedRoute';
import DashboardLayout from './components/dashboard/DashboardLayout';
import Notes from './pages/Notes';
import Reminders from './pages/Reminders';
import Archive from './pages/Archive';
import Trash from './pages/Trash';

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


      <Route path='/app' element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
          <Route index element={<Notes />} />
          <Route path="reminders" element={<Reminders />} />
          <Route path="archive" element={<Archive />} />
          <Route path="trash" element={<Trash />} />
      </Route>
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
};

export default App;
