import { Route, Routes } from 'react-router-dom';

import Registration from './pages/Registration';
import Login from './pages/Login';
import Home from './pages/Home';
import Layout from './components/Layout';
import { ROUTES } from './constants/routes';

import './App.css';

function App() {
  return (
    <Routes>
      <Route path={ROUTES.HOME} element={<Layout />}>
        <Route index element={<Home />} />
      </Route>
      <Route path={ROUTES.REGISTER} element={<Registration />} />
      <Route path={ROUTES.LOGIN} element={<Login />} />
    </Routes>
  );
}

export default App;
