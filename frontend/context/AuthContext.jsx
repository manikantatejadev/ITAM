import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { clearStoredAuth, getStoredAuth, setStoredAuth } from '../utils/auth';

const AuthContext = createContext({
  user: null,
  token: null,
  ready: false,
  login: () => {},
  logout: () => {},
});

export function AuthProvider({ children }) {
  const router = useRouter();
  const [auth, setAuth] = useState({ token: null, user: null });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = getStoredAuth();
    setAuth(stored);
    const isLoginRoute = router.pathname === '/login';

    if (!stored.token || !stored.user) {
      if (!isLoginRoute) {
        router.replace('/login');
        return;
      }
    } else if (isLoginRoute) {
      router.replace('/');
      return;
    }
    setReady(true);
  }, [router.pathname]);

  const login = useCallback((token, user) => {
    setStoredAuth(token, user);
    setAuth({ token, user });
  }, []);

  const logout = useCallback(() => {
    clearStoredAuth();
    setAuth({ token: null, user: null });
    router.replace('/login');
  }, [router]);

  return (
    <AuthContext.Provider value={{ ...auth, ready, login, logout }}>
      {ready ? (
        children
      ) : (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-100 p-2 flex items-center justify-center shadow-sm">
            <img src="/images/progience-icon.png" alt="Progience" className="w-full h-full object-contain" />
          </div>
          <div className="w-7 h-7 rounded-full border-2 border-orange-200 border-t-orange-500 animate-spin" />
        </div>
      )}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
