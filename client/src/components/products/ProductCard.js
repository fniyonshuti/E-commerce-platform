import React from 'react';
import { Link } from 'react-router-dom';
import { FiStar } from 'react-icons/fi';

const ProductCard = ({ product }) => {
    const price = product.discount > 0
        ? product.price - (product.price * product.discount / 100)
        : product.price;

    return (
        <div className="product-card flex flex-col h-full">
            <Link to={`/products/${product._id}`} className="block">
                <img
                    src={product.images[0]?.url || '/images/placeholder.png'}
                    alt={product.images[0]?.alt || product.name}
                    className="w-full h-48 object-cover rounded-t-lg"
                />
            </Link>
            <div className="flex-1 flex flex-col p-4">
                <Link to={`/products/${product._id}`} className="font-semibold text-gray-900 text-lg hover:text-primary-600 transition-colors mb-2">
                    {product.name}
                </Link>
                <div className="flex items-center space-x-2 mb-2">
                    <span className="text-primary-600 font-bold text-lg">${price.toFixed(2)}</span>
                    {product.discount > 0 && (
                        <span className="text-gray-400 line-through text-sm">${product.price.toFixed(2)}</span>
                    )}
                </div>
                <div className="flex items-center space-x-1 mb-2">
                    <FiStar className={product.rating?.average >= 1 ? 'text-yellow-400' : 'text-gray-300'} />
                    <span className="text-sm text-gray-600">{product.rating?.average?.toFixed(1) || '0.0'}</span>
                    <span className="text-xs text-gray-400">({product.rating?.count || 0})</span>
                </div>
                <p className="text-gray-500 text-sm flex-1 line-clamp-2 mb-2">{product.description.slice(0, 60)}...</p>
                <Link to={`/products/${product._id}`} className="btn-outline w-full mt-auto">View Details</Link>
            </div>
        </div>
    );
};

export default ProductCard; 