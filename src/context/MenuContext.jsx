// src/context/MenuContext.js
import React, { createContext, useState, useContext } from 'react';

// Create a Context for the menu
const MenuContext = createContext();

// Create a Provider component
export const MenuProvider = ({ children }) => {
  const [menuData, setMenuData] = useState([
    {
      id: 1,
      name: 'Dish 1',
      category: 'Appetizers',
      price: 5.99,
      description: 'Tasty appetizer',
      image: 'https://example.com/dish1.jpg',
    },
    {
      id: 2,
      name: 'Dish 2',
      category: 'Main Course',
      price: 12.99,
      description: 'Delicious main course',
      image: 'https://example.com/dish2.jpg',
    },
  ]); // Sample menu data

  // Function to add a new dish
  const addDish = (newDish) => {
    setMenuData((prevData) => [...prevData, newDish]); // Add new dish to the menu
  };

  return (
    <MenuContext.Provider value={{ menuData, addDish }}>
      {children}
    </MenuContext.Provider>
  );
};

// Custom hook to use the MenuContext
export const useMenu = () => useContext(MenuContext);
