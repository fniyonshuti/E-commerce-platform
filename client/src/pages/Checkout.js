import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { FiCreditCard, FiTruck, FiUser } from 'react-icons/fi';

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY);

const CheckoutForm = () => {
    const navigate = useNavigate();
    const stripe = useStripe();
    const elements = useElements();
    const { user } = useAuth();
    const { items, total, getCheckoutItems, clearCart } = useCart();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const [shippingAddress, setShippingAddress] = useState({
        firstName: user?.firstName || '',
        lastName: user?.lastName || '',
        email: user?.email || '',
        phone: user?.phone || '',
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'United States'
    });

    const [paymentMethod, setPaymentMethod] = useState('stripe');

    const shippingCost = total > 500 ? 0 : 25;
    const tax = total * 0.085;
    const finalTotal = total + shippingCost + tax;

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!stripe || !elements) return;

        setLoading(true);
        setError('');

        try {
            // Create order
            const orderData = {
                items: getCheckoutItems(),
                shippingAddress,
                paymentMethod
            };

            const orderRes = await axios.post('/api/orders', orderData);
            const order = orderRes.data.order;

            if (paymentMethod === 'stripe') {
                // Create payment intent
                const paymentRes = await axios.post('/api/payments/create-payment-intent', {
                    amount: finalTotal
                });

                const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(
                    paymentRes.data.clientSecret,
                    {
                        payment_method: {
                            card: elements.getElement(CardElement),
                        }
                    }
                );

                if (stripeError) {
                    setError(stripeError.message);
                    return;
                }

                // Confirm payment
                await axios.post('/api/payments/confirm-payment', {
                    paymentIntentId: paymentIntent.id,
                    orderId: order._id
                });
            }

            clearCart();
            navigate(`/orders/${order._id}`, { state: { success: true } });
        } catch (err) {
            setError(err.response?.data?.message || 'Checkout failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            {/* Shipping Information */}
            <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                    <FiUser className="mr-2" />
                    Shipping Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                        type="text"
                        placeholder="First Name"
                        value={shippingAddress.firstName}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, firstName: e.target.value })}
                        className="input-field"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Last Name"
                        value={shippingAddress.lastName}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, lastName: e.target.value })}
                        className="input-field"
                        required
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={shippingAddress.email}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, email: e.target.value })}
                        className="input-field"
                        required
                    />
                    <input
                        type="tel"
                        placeholder="Phone"
                        value={shippingAddress.phone}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, phone: e.target.value })}
                        className="input-field"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Street Address"
                        value={shippingAddress.street}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, street: e.target.value })}
                        className="input-field md:col-span-2"
                        required
                    />
                    <input
                        type="text"
                        placeholder="City"
                        value={shippingAddress.city}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                        className="input-field"
                        required
                    />
                    <input
                        type="text"
                        placeholder="State"
                        value={shippingAddress.state}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, state: e.target.value })}
                        className="input-field"
                        required
                    />
                    <input
                        type="text"
                        placeholder="ZIP Code"
                        value={shippingAddress.zipCode}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, zipCode: e.target.value })}
                        className="input-field"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Country"
                        value={shippingAddress.country}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, country: e.target.value })}
                        className="input-field"
                        required
                    />
                </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                    <FiCreditCard className="mr-2" />
                    Payment Method
                </h2>
                <div className="space-y-4">
                    <label className="flex items-center">
                        <input
                            type="radio"
                            value="stripe"
                            checked={paymentMethod === 'stripe'}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            className="mr-2"
                        />
                        Credit Card (Stripe)
                    </label>
                    <label className="flex items-center">
                        <input
                            type="radio"
                            value="paypal"
                            checked={paymentMethod === 'paypal'}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            className="mr-2"
                        />
                        PayPal
                    </label>
                    <label className="flex items-center">
                        <input
                            type="radio"
                            value="cash-on-delivery"
                            checked={paymentMethod === 'cash-on-delivery'}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            className="mr-2"
                        />
                        Cash on Delivery
                    </label>
                </div>
                {paymentMethod === 'stripe' && (
                    <div className="mt-4 p-4 border rounded-lg">
                        <CardElement
                            options={{
                                style: {
                                    base: {
                                        fontSize: '16px',
                                        color: '#424770',
                                        '::placeholder': {
                                            color: '#aab7c4',
                                        },
                                    },
                                    invalid: {
                                        color: '#9e2146',
                                    },
                                },
                            }}
                        />
                    </div>
                )}
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                    <FiTruck className="mr-2" />
                    Order Summary
                </h2>
                <div className="space-y-2">
                    {items.map((item) => {
                        const price = item.discount > 0
                            ? item.price - (item.price * item.discount / 100)
                            : item.price;
                        const itemTotal = price * item.quantity;

                        return (
                            <div key={item._id} className="flex justify-between">
                                <span>{item.name} x {item.quantity}</span>
                                <span>${itemTotal.toFixed(2)}</span>
                            </div>
                        );
                    })}
                    <hr className="my-2" />
                    <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Shipping</span>
                        <span>{shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Tax</span>
                        <span>${tax.toFixed(2)}</span>
                    </div>
                    <hr className="my-2" />
                    <div className="flex justify-between font-semibold text-lg">
                        <span>Total</span>
                        <span>${finalTotal.toFixed(2)}</span>
                    </div>
                </div>
            </div>

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                    {error}
                </div>
            )}

            <button
                type="submit"
                disabled={loading || !stripe}
                className="btn-primary w-full text-lg py-3"
            >
                {loading ? 'Processing...' : `Place Order - $${finalTotal.toFixed(2)}`}
            </button>
        </form>
    );
};

const Checkout = () => {
    const { items } = useCart();
    const navigate = useNavigate();

    useEffect(() => {
        if (items.length === 0) {
            navigate('/cart');
        }
    }, [items, navigate]);

    if (items.length === 0) {
        return null;
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-10">
            <h1 className="text-2xl font-bold text-gray-900 mb-8">Checkout</h1>
            <Elements stripe={stripePromise}>
                <CheckoutForm />
            </Elements>
        </div>
    );
};

export default Checkout; 