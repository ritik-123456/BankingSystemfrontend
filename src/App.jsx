import { useEffect } from 'react';
import { RouterProvider } from './router/Router';
import { useRouter } from './hooks/useRouter';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './hooks/useAuth';
import { ToastProvider } from './context/ToastContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { ToastContainer } from './components/common/ToastContainer';
import { HomePage } from './pages/HomePage';
import { ArchitecturePage } from './pages/ArchitecturePage';
import { SecurityPage } from './pages/SecurityPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { DashboardPage } from './pages/DashboardPage';

function AppRoutes() {
  const { pathname, navigate } = useRouter();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (pathname.startsWith('/dashboard') && !isAuthenticated) {
      navigate('/login', { replace: true });
    } else if ((pathname === '/login' || pathname === '/register') && isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [pathname, isAuthenticated, navigate]);

  const renderPage = () => {
    if (pathname === '/architecture') return <ArchitecturePage />;
    if (pathname === '/security') return <SecurityPage />;
    if (pathname === '/login') return isAuthenticated ? <DashboardPage /> : <LoginPage />;
    if (pathname === '/register') return isAuthenticated ? <DashboardPage /> : <RegisterPage />;
    if (pathname.startsWith('/dashboard')) return isAuthenticated ? <DashboardPage /> : <LoginPage />;
    return <HomePage />;
  };

  const isAuthPage = pathname === '/login' || pathname === '/register';
  const hideNavbar = isAuthPage && !isAuthenticated;
  const hideFooter = isAuthPage || pathname.startsWith('/dashboard');

  return (
    <>
      <ToastContainer />
      {!hideNavbar && <Navbar />}
      {renderPage()}
      {!hideFooter && <Footer />}
    </>
  );
}

function App() {
  return (
    <RouterProvider>
      <ToastProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </ToastProvider>
    </RouterProvider>
  );
}

export default App;
