import React, { createContext, useState, useEffect } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [userSession, setUserSession] = useState(null);

  useEffect(() => {
    const guestSession = localStorage.getItem("guest_session_id");
    const email = localStorage.getItem("user_email");

    if (guestSession && email) {
      setUserSession({ email });
    }
  }, []);

  const login = (email, guestSessionId) => {
    localStorage.setItem("user_email", email);
    localStorage.setItem("guest_session_id", guestSessionId);
    setUserSession({ email });
  };

  const logout = () => {
    localStorage.removeItem("user_email");
    localStorage.removeItem("guest_session_id");
    setUserSession(null);
  };

  return (
    <UserContext.Provider value={{ userSession, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};
