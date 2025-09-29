// src/pages/MenuPage.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import DishCard from '../components/DishCard';
import { menuData } from '../data/MenuData'; // Mock data for dishes

const MenuPage = () => {
  const [filteredCategory, setFilteredCategory] = useState("All");

  const categories = ["All", "Appetizers", "Main Course", "Desserts"];

  const handleCategoryFilter = (category) => {
    setFilteredCategory(category);
  };

  const filteredDishes = filteredCategory === "All" 
    ? menuData
    : menuData.filter(dish => dish.category === filteredCategory);

  return (
    <div className="">
      <div className='justify-center items-center flex'>
      <h1 className="container text-6xl font-semibold  justify-center items-center flex py-12">Our Menu</h1>
      </div>
      <div className="flex space-x-4 mb-6  justify-center ">
        {categories.map((category) => (
          <button 
            key={category}
            className="bg-[rgb(22,50,79)] text-white px-7 py-2 rounded text-xl hover:bg-[rgb(28,86,148)]"
            onClick={() => handleCategoryFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>
<div className='justify-center items-center flex'>
      <div className="grid grid-cols-1 sm:grid-cols-2  gap-12   w-3/4">
        {filteredDishes.map(dish => (
          <Link className='' key={dish.id} to={`/dish/${dish.id}`}>
            <DishCard dish={dish} />
          </Link>
        ))}
      </div>
      </div>
    </div>
  );
};

export default MenuPage;
