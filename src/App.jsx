import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MenuPage from './pages/MenuPage';
import DishDetailsPage from './pages/DishDetailsPage';
import AdminPanel from './pages/AdminPanel';
import LoginPage from './pages/LoginPage';

function App() {
  return (
    <Router>
      <Routes>
        {/* Main Menu Page */}
        <Route path="/" element={<MenuPage />} />
        
        {/* Dish Details Page */}
        <Route path="/dish/:id" element={<DishDetailsPage />} />
        
        {/* Admin Panel (Protected Route) */}
        <Route path="/admin" element={<AdminPanel />} />
        
        {/* Admin Login Page */}
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </Router>
  );
}

export default App;
