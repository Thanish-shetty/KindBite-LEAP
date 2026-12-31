import { createContext, useEffect, useMemo, useState } from "react";
import { authService } from "../services/authService";
export const AuthContext = createContext(null);
const KEY = "kindbright_profile";
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || null;
    } catch {
      return null;
    }
  });
  useEffect(() => {
    if (user) localStorage.setItem(KEY, JSON.stringify(user));
    else localStorage.removeItem(KEY);
  }, [user]);
  const value = useMemo(
    () => ({
      user,
      async login(credentials) {
        const result = await authService.login(credentials);
        setUser(result.user);
        return result.user;
      },
      async register(details) {
        const result = await authService.register(details);
        const u = result.user;
        setUser({
          id: u._id || u.id,
          username: u.username,
          email: u.email,
          role: u.role,
        });
        return u;
      },
      async logout() {
        try {
          await authService.logout();
        } finally {
          setUser(null);
        }
      },
    }),
    [user],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
