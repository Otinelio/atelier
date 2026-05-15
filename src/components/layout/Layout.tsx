import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export function Layout() {
  const location = useLocation();
  const isPublicPage = ['/', '/about', '/contact', '/menu'].includes(location.pathname);

  return (
    <div className="app-container">
      {isPublicPage && <Navbar />}
      <main className={isPublicPage ? 'public-main' : 'admin-main'}>
        <Outlet />
      </main>
      {isPublicPage && <Footer />}
    </div>
  );
}
