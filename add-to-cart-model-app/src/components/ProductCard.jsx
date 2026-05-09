import React from 'react';
import { Plus } from 'lucide-react';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden flex flex-col h-full border border-gray-100">
      <div className="p-6 flex-grow flex flex-col items-center justify-center bg-white group cursor-pointer relative overflow-hidden">
        <div className="absolute inset-0 bg-gray-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <img 
          src={product.image} 
          alt={product.title} 
          className="h-48 w-auto object-contain z-10 group-hover:scale-105 transition-transform duration-500 ease-out"
        />
      </div>
      
      <div className="p-5 flex flex-col flex-grow bg-white border-t border-gray-50">
        <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-2">
          {product.category}
        </div>
        <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2 min-h-[40px]" title={product.title}>
          {product.title}
        </h3>
        
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-lg font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>
          <button
            onClick={() => onAddToCart(product)}
            className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1"
          >
            <Plus className="w-4 h-4" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
