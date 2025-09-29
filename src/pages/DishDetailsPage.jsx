// src/pages/DishDetailsPage.jsx
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { menuData } from '../data/MenuData';

const DishDetailsPage = () => {
  const { id } = useParams();
  const dish = menuData.find(d => d.id === parseInt(id));

  if (!dish) {
    return <div>Dish not found!</div>;
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="bg-white shadow-lg rounded-lg ">
        <img  src={dish.image} alt={dish.name} className=" " />
        <h2 className="text-4xl font-semibold mb-2">{dish.name}</h2>
        <p className="text-lg mb-4">{dish.description}</p>
        <p className="text-xl font-bold text-blue-500">${dish.price}</p>
        <Link to="/" className="mt-4 text-blue-500">Back to Menu</Link>
      </div>
    </div>
  );
};

export default DishDetailsPage;
