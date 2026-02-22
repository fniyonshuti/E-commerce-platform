import React, { useEffect, useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import axios from 'axios';
import { FiPackage, FiDollarSign, FiMapPin, FiCreditCard, FiTruck, FiCheckCircle } from 'react-icons/fi';

const OrderDetail = () => {
    const { id } = useParams();
    const location = useLocation();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const res = await axios.get(`/api/orders/${id}`);
                setOrder(res.data);
            } catch (err) {
                setError('Failed to load order details');
            } finally {
                setLoading(false);
            }
        };
        fetchOrder();
    }, [id]);

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'processing':
                return 'bg-blue-100 text-blue-800';
            case 'shipped':
                return 'bg-purple-100 text-purple-800';
            case 'delivered':
                return 'bg-green-100 text-green-800';
            case 'cancelled':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getPaymentMethodText = (method) => {
        switch (method) {
            case 'stripe':
                return 'Credit Card (Stripe)';
            case 'paypal':
                return 'PayPal';
            case 'cash-on-delivery':
                return 'Cash on Delivery';
            default:
                return method;
        }
    };

    if (loading) {
        return (
            <div className="max-w-4xl mx-auto px-4 py-10">
                <div className="text-center py-16">Loading...</div>
            </div>
        );
    }

    if (error || !order) {
        return (
            <div className="max-w-4xl mx-auto px-4 py-10">
                <div className="text-center py-16 text-red-600">{error || 'Order not found'}</div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-10">
            {/* Success Message */}
            {location.state?.success && (
                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-6">
                    <div className="flex items-center">
                        <FiCheckCircle className="mr-2" />
                        Order placed successfully! Thank you for your purchase.
                    </div>
                </div>
            )}

            {/* Order Header */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            Order #{order._id.slice(-8).toUpperCase()}
                        </h1>
                        <p className="text-gray-600 mt-1">Placed on {formatDate(order.createdAt)}</p>
                    </div>
                    <div className="mt-4 md:mt-0">
                        <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </span>
                    </div>
                </div>

                {/* Order Summary */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center text-gray-600">
                        <FiPackage className="mr-2" />
                        {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                    </div>
                    <div className="flex items-center text-gray-600">
                        <FiDollarSign className="mr-2" />
                        Total: ${order.totalPrice.toFixed(2)}
                    </div>
                    <div className="flex items-center text-gray-600">
                        <FiCreditCard className="mr-2" />
                        {getPaymentMethodText(order.paymentMethod)}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Order Items */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-lg shadow p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Items</h2>
                        <div className="space-y-4">
                            {order.items.map((item, index) => (
                                <div key={index} className="flex items-center space-x-4 p-4 border rounded-lg">
                                    <img
                                        src={item.image || '/images/placeholder.png'}
                                        alt={item.name}
                                        className="w-16 h-16 object-cover rounded"
                                    />
                                    <div className="flex-1">
                                        <h3 className="font-medium text-gray-900">{item.name}</h3>
                                        <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                                        <p className="text-sm text-gray-500">Price: ${item.price.toFixed(2)} each</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-medium text-gray-900">
                                            ${(item.price * item.quantity).toFixed(2)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Order Details */}
                <div className="space-y-6">
                    {/* Shipping Address */}
                    <div className="bg-white rounded-lg shadow p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                            <FiMapPin className="mr-2" />
                            Shipping Address
                        </h2>
                        <div className="text-sm text-gray-600 space-y-1">
                            <p>{order.shippingAddress.firstName} {order.shippingAddress.lastName}</p>
                            <p>{order.shippingAddress.street}</p>
                            <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
                            <p>{order.shippingAddress.country}</p>
                            <p className="mt-2">{order.shippingAddress.email}</p>
                            <p>{order.shippingAddress.phone}</p>
                        </div>
                    </div>

                    {/* Payment Information */}
                    <div className="bg-white rounded-lg shadow p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                            <FiCreditCard className="mr-2" />
                            Payment Information
                        </h2>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Payment Method:</span>
                                <span className="font-medium">{getPaymentMethodText(order.paymentMethod)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Payment Status:</span>
                                <span className={`font-medium ${order.isPaid ? 'text-green-600' : 'text-yellow-600'}`}>
                                    {order.isPaid ? 'Paid' : 'Pending'}
                                </span>
                            </div>
                            {order.isPaid && order.paidAt && (
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Paid On:</span>
                                    <span className="font-medium">{formatDate(order.paidAt)}</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="bg-white rounded-lg shadow p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                            <FiDollarSign className="mr-2" />
                            Order Summary
                        </h2>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Subtotal:</span>
                                <span>${order.itemsPrice.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Shipping:</span>
                                <span>{order.shippingPrice === 0 ? 'Free' : `$${order.shippingPrice.toFixed(2)}`}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Tax:</span>
                                <span>${order.taxPrice.toFixed(2)}</span>
                            </div>
                            <hr className="my-2" />
                            <div className="flex justify-between font-semibold text-lg">
                                <span>Total:</span>
                                <span>${order.totalPrice.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>

                    {/* Tracking Information */}
                    {order.trackingNumber && (
                        <div className="bg-white rounded-lg shadow p-6">
                            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                                <FiTruck className="mr-2" />
                                Tracking Information
                            </h2>
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Tracking Number:</span>
                                    <span className="font-medium">{order.trackingNumber}</span>
                                </div>
                                {order.isDelivered && order.deliveredAt && (
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Delivered On:</span>
                                        <span className="font-medium">{formatDate(order.deliveredAt)}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default OrderDetail; 