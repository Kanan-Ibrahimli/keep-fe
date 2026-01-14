import { Outlet } from 'react-router-dom';

import { Header } from './Header';
import { Footer } from './Footer';

function Layout() {
  return (
    <div style={{ padding: 20 }}>
      <Header />

      <Outlet />

      <Footer />
    </div>
  );
}

export default Layout;
