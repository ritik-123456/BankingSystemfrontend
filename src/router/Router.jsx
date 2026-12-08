import { useCallback, useEffect, useState } from 'react';
import { RouterContext } from '../context/contexts';
import { useRouter } from '../hooks/useRouter';

export function RouterProvider({ children }) {
  const [pathname, setPathname] = useState(() => window.location.pathname || '/');

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to, { replace = false } = {}) => {
    if (to === window.location.pathname) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (replace) {
      window.history.replaceState({}, '', to);
    } else {
      window.history.pushState({}, '', to);
    }
    setPathname(to);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <RouterContext.Provider value={{ pathname, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function Link({ to, children, className = '', onClick, ...props }) {
  const { navigate } = useRouter();

  const handleClick = (e) => {
    if (onClick) onClick(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} className={className} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}

export function NavLink({ to, children, className = '', activeClassName = 'active', exact = false, ...props }) {
  const { pathname } = useRouter();
  const isActive = exact ? pathname === to : pathname === to || (to !== '/' && pathname.startsWith(to));
  const combinedClass = `${className} ${isActive ? activeClassName : ''}`.trim();

  return (
    <Link to={to} className={combinedClass} aria-current={isActive ? 'page' : undefined} {...props}>
      {children}
    </Link>
  );
}
