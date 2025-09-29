// src/auth.js
export const isAuthenticated = () => {
    return localStorage.getItem("adminLoggedIn") === "true";
  };
  
  export const login = () => {
    localStorage.setItem("adminLoggedIn", "true");
  };
  
  export const logout = () => {
    localStorage.setItem("adminLoggedIn", "false");
  };
  