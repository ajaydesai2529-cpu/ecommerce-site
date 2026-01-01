import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../features/cartSlice';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300">
      <img src={product.image} alt={product.title} className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300" />
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 truncate mb-2">{product.title}</h3>
        <p className="text-2xl font-bold text-blue-600 mb-4">${product.price}</p>
        <button onClick={() => dispatch(addToCart(product))} className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-all duration-200 font-semibold">
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;

