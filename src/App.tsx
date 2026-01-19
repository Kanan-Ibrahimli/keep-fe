import type { FC } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

import Home from './pages/Home';
import Layout from './components/Layout';
import { ROUTES } from './constants/routes';
import AuthPage from './pages/AuthPage';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';

const App: FC = () => {
  return (
    <Routes>
      <Route path={ROUTES.HOME} element={<Layout />}>
        <Route index element={<Home />} />
      </Route>

      <Route path={ROUTES.AUTH} element={<AuthPage />}>
       <Route index element= {<Navigate to={ROUTES.LOGIN} />} />
        <Route path={ROUTES.LOGIN} element={<LoginForm />} />
        <Route path={ROUTES.REGISTER} element={<RegisterForm />} />
      </Route>
    </Routes>
  );
}

export default App;
