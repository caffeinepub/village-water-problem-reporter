import { createContext, useContext, useEffect, useState } from "react";

interface AuthContextType {
  userToken: string | null;
  userName: string | null;
  adminToken: string | null;
  loginUser: (token: string, name: string) => void;
  logoutUser: () => void;
  loginAdmin: (token: string) => void;
  logoutAdmin: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [userToken, setUserToken] = useState<string | null>(() =>
    localStorage.getItem("wpr_user_token"),
  );
  const [userName, setUserName] = useState<string | null>(() =>
    localStorage.getItem("wpr_user_name"),
  );
  const [adminToken, setAdminToken] = useState<string | null>(() =>
    localStorage.getItem("wpr_admin_token"),
  );

  useEffect(() => {
    if (userToken) localStorage.setItem("wpr_user_token", userToken);
    else localStorage.removeItem("wpr_user_token");
  }, [userToken]);

  useEffect(() => {
    if (userName) localStorage.setItem("wpr_user_name", userName);
    else localStorage.removeItem("wpr_user_name");
  }, [userName]);

  useEffect(() => {
    if (adminToken) localStorage.setItem("wpr_admin_token", adminToken);
    else localStorage.removeItem("wpr_admin_token");
  }, [adminToken]);

  const loginUser = (token: string, name: string) => {
    setUserToken(token);
    setUserName(name);
  };

  const logoutUser = () => {
    setUserToken(null);
    setUserName(null);
  };

  const loginAdmin = (token: string) => setAdminToken(token);
  const logoutAdmin = () => setAdminToken(null);

  return (
    <AuthContext.Provider
      value={{
        userToken,
        userName,
        adminToken,
        loginUser,
        logoutUser,
        loginAdmin,
        logoutAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
