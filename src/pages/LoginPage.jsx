// src/pages/LoginPage.jsx
import React from 'react';
import { login } from '../auth'; // Importing the login logic
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    login(); // This will mark the user as logged in (stored in localStorage)
    navigate("/admin"); // Redirect to Admin Panel after login
  };

  return (
    <div className="container mx-auto px-4 py-6 justify-center items-center flex flex-col">
      <h1 className="text-3xl font-bold mb-4">Admin Login</h1>
      <button
        onClick={handleLogin}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Log in as Admin
      </button>
    </div>
  );
};

export default LoginPage;
