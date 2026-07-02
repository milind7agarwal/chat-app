import { createContext, useContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const initialUserState = localStorage.getItem("ChatApp");
  const [authUser, setAuthUser] = useState(
    initialUserState ? JSON.parse(initialUserState) : null
  );

  return (
    <AuthContext.Provider value={[authUser, setAuthUser]}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
