// src/components/DishCard.jsx
import React from 'react';

const DishCard = ({ dish }) => {
  return (
    <div className="bg-white shadow-lg rounded-lg p-4">
      <img src={dish.image} alt={dish.name} className="w-full h-48 object-cover mb-4" />
      <h3 className="text-xl font-semibold">{dish.name}</h3>
      <p>{dish.description}</p>
      <p className="text-lg font-bold text-blue-500">${dish.price}</p>
    </div>
  );
};

export default DishCard;
