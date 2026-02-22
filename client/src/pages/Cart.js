import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { FiTrash2, FiPlus, FiMinus } from 'react-icons/fi';

const Cart = () => {
    const { items, total, itemCount, updateQuantity, removeFromCart } = useCart();

    if (items.length === 0) {
        return (
            <div className="max-w-4xl mx-auto px-4 py-16 text-center">
                <h1 className="text-2xl font-bold text-gray-900 mb-4">Your Cart</h1>
                <p className="text-gray-600 mb-8">Your cart is empty.</p>
                <Link to="/products" className="btn-primary">Continue Shopping</Link>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-10">
            <h1 className="text-2xl font-bold text-gray-900 mb-8">Your Cart ({itemCount} items)</h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-4">
                    {items.map((item) => {
                        const price = item.discount > 0
                            ? item.price - (item.price * item.discount / 100)
                            : item.price;
                        const itemTotal = price * item.quantity;

                        return (
                            <div key={item._id} className="bg-white rounded-lg shadow p-6 flex flex-col md:flex-row gap-4">
                                <img
                                    src={item.image || '/images/placeholder.png'}
                                    alt={item.name}
                                    className="w-24 h-24 object-cover rounded"
                                />
                                <div className="flex-1">
                                    <h3 className="font-semibold text-lg text-gray-900 mb-2">{item.name}</h3>
                                    <div className="flex items-center space-x-2 mb-2">
                                        <span className="text-primary-600 font-bold">${price.toFixed(2)}</span>
                                        {item.discount > 0 && (
                                            <span className="text-gray-400 line-through text-sm">${item.price.toFixed(2)}</span>
                                        )}
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center border rounded-lg overflow-hidden">
                                            <button
                                                type="button"
                                                className="px-3 py-1 text-gray-600 hover:bg-gray-100"
                                                onClick={() => updateQuantity(item._id, item.quantity - 1)}
                                                disabled={item.quantity <= 1}
                                            >
                                                <FiMinus />
                                            </button>
                                            <span className="px-3 py-1 text-center min-w-[3rem]">{item.quantity}</span>
                                            <button
                                                type="button"
                                                className="px-3 py-1 text-gray-600 hover:bg-gray-100"
                                                onClick={() => updateQuantity(item._id, item.quantity + 1)}
                                                disabled={item.quantity >= item.stock}
                                            >
                                                <FiPlus />
                                            </button>
                                        </div>
                                        <button
                                            type="button"
                                            className="text-red-500 hover:text-red-700 transition-colors"
                                            onClick={() => removeFromCart(item._id)}
                                        >
                                            <FiTrash2 />
                                        </button>
                                    </div>
                                    <div className="text-right mt-2">
                                        <span className="font-semibold">${itemTotal.toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-lg shadow p-6 sticky top-4">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
                        <div className="space-y-2 mb-4">
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Shipping</span>
                                <span>{total > 500 ? 'Free' : '$25.00'}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Tax</span>
                                <span>${(total * 0.085).toFixed(2)}</span>
                            </div>
                            <hr className="my-2" />
                            <div className="flex justify-between font-semibold text-lg">
                                <span>Total</span>
                                <span>${(total + (total > 500 ? 0 : 25) + (total * 0.085)).toFixed(2)}</span>
                            </div>
                        </div>
                        <Link to="/checkout" className="btn-primary w-full text-center">Proceed to Checkout</Link>
                        <Link to="/products" className="btn-outline w-full text-center mt-2">Continue Shopping</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart; 