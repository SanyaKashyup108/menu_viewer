// src/pages/AdminPanel.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { isAuthenticated } from '../auth'; // Import the authentication logic

const AdminPanel = () => {
  const navigate = useNavigate();

  // Check if the admin is authenticated
  if (!isAuthenticated()) {
    navigate("/login"); // Redirect to login if not authenticated
    return null; // Don't render the admin panel if not logged in
  }

  const [dishName, setDishName] = useState("");
  const [dishPrice, setDishPrice] = useState("");
  const [dishCategory, setDishCategory] = useState("Appetizers");
  const [dishDescription, setDishDescription] = useState("");
  const [dishImage, setDishImage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const newDish = {
      id: Date.now(),
      name: dishName,
      price: parseFloat(dishPrice),
      category: dishCategory,
      description: dishDescription,
      image: dishImage,
    };
    // Add the new dish to the menu (this is just an example, you would store it in state or backend)
    console.log(newDish);
    navigate("/"); // Redirect back to the menu page
  };

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-3xl font-bold mb-4">Add a New Dish</h1>
      <form onSubmit={handleSubmit} className="bg-white p-6 shadow-md rounded-lg">
        <label className="block mb-2">Dish Name</label>
        <input
          type="text"
          value={dishName}
          onChange={(e) => setDishName(e.target.value)}
          required
          className="w-full mb-4 p-2 border rounded"
        />
        <label className="block mb-2">Price</label>
        <input
          type="number"
          value={dishPrice}
          onChange={(e) => setDishPrice(e.target.value)}
          required
          className="w-full mb-4 p-2 border rounded"
        />
        <label className="block mb-2">Category</label>
        <select
          value={dishCategory}
          onChange={(e) => setDishCategory(e.target.value)}
          className="w-full mb-4 p-2 border rounded"
        >
          <option value="Appetizers">Appetizers</option>
          <option value="Main Course">Main Course</option>
          <option value="Desserts">Desserts</option>
        </select>
        <label className="block mb-2">Description</label>
        <textarea
          value={dishDescription}
          onChange={(e) => setDishDescription(e.target.value)}
          required
          className="w-full mb-4 p-2 border rounded"
        />
        <label className="block mb-2">Image URL</label>
        <input
          type="url"
          value={dishImage}
          onChange={(e) => setDishImage(e.target.value)}
          required
          className="w-full mb-4 p-2 border rounded"
        />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
          Add Dish
        </button>
      </form>
    </div>
  );
};

export default AdminPanel;
