import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../contexts/CartContext';
import { FiStar, FiPlus, FiMinus } from 'react-icons/fi';

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [error, setError] = useState('');
    const { addToCart, isInCart } = useCart();

    useEffect(() => {
        const fetchProduct = async () => {
            setLoading(true);
            try {
                const res = await axios.get(`/api/products/${id}`);
                setProduct(res.data);
            } catch (err) {
                setProduct(null);
                setError('Product not found.');
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const handleAddToCart = () => {
        if (product && quantity > 0 && quantity <= product.stock) {
            addToCart(product, quantity);
        }
    };

    if (loading) {
        return <div className="text-center py-16">Loading...</div>;
    }
    if (!product) {
        return <div className="text-center py-16 text-gray-500">{error}</div>;
    }

    const price = product.discount > 0
        ? product.price - (product.price * product.discount / 100)
        : product.price;

    return (
        <div className="max-w-5xl mx-auto px-4 py-10">
            <div className="flex flex-col md:flex-row gap-10">
                {/* Images */}
                <div className="flex-1 flex flex-col items-center">
                    <img
                        src={product.images[0]?.url || '/images/placeholder.png'}
                        alt={product.images[0]?.alt || product.name}
                        className="w-full max-w-md h-80 object-cover rounded-lg shadow-md mb-4"
                    />
                    <div className="flex space-x-2 mt-2">
                        {product.images.slice(1).map((img, idx) => (
                            <img
                                key={idx}
                                src={img.url}
                                alt={img.alt || product.name}
                                className="w-16 h-16 object-cover rounded border border-gray-200"
                            />
                        ))}
                    </div>
                </div>

                {/* Details */}
                <div className="flex-1 space-y-6">
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
                    <div className="flex items-center space-x-2 mb-2">
                        <span className="text-primary-600 font-bold text-2xl">${price.toFixed(2)}</span>
                        {product.discount > 0 && (
                            <span className="text-gray-400 line-through text-lg">${product.price.toFixed(2)}</span>
                        )}
                        <span className="ml-4 flex items-center text-yellow-500">
                            <FiStar className="mr-1" />
                            {product.rating?.average?.toFixed(1) || '0.0'}
                            <span className="text-xs text-gray-400 ml-1">({product.rating?.count || 0})</span>
                        </span>
                    </div>
                    <p className="text-gray-700 text-base mb-4">{product.description}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                        <div><span className="font-semibold">Category:</span> {product.category.replace('-', ' ')}</div>
                        <div><span className="font-semibold">SKU:</span> {product.sku}</div>
                        <div><span className="font-semibold">Stock:</span> {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}</div>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 mt-2">
                        <div><span className="font-semibold">Dimensions:</span> {product.dimensions.length} x {product.dimensions.width} x {product.dimensions.height} {product.dimensions.unit}</div>
                        <div><span className="font-semibold">Weight:</span> {product.weight} {product.weightUnit}</div>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 mt-2">
                        <div><span className="font-semibold">Materials:</span> {product.materials.join(', ')}</div>
                        {product.colors.length > 0 && (
                            <div className="flex items-center gap-1"><span className="font-semibold">Colors:</span> {product.colors.map((c, i) => (
                                <span key={i} className="inline-block w-4 h-4 rounded-full border border-gray-300 mr-1" style={{ background: c.hexCode }} title={c.name}></span>
                            ))}</div>
                        )}
                    </div>

                    {/* Add to Cart */}
                    <div className="flex items-center gap-4 mt-6">
                        <div className="flex items-center border rounded-lg overflow-hidden">
                            <button
                                type="button"
                                className="px-3 py-2 text-lg text-gray-600 hover:bg-gray-100"
                                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                disabled={quantity <= 1}
                            >
                                <FiMinus />
                            </button>
                            <input
                                type="number"
                                className="w-12 text-center border-none focus:ring-0"
                                value={quantity}
                                min={1}
                                max={product.stock}
                                onChange={e => setQuantity(Math.max(1, Math.min(product.stock, Number(e.target.value))))}
                            />
                            <button
                                type="button"
                                className="px-3 py-2 text-lg text-gray-600 hover:bg-gray-100"
                                onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                                disabled={quantity >= product.stock}
                            >
                                <FiPlus />
                            </button>
                        </div>
                        <button
                            className="btn-primary text-lg"
                            onClick={handleAddToCart}
                            disabled={product.stock === 0 || isInCart(product._id)}
                        >
                            {product.stock === 0 ? 'Out of Stock' : isInCart(product._id) ? 'In Cart' : 'Add to Cart'}
                        </button>
                    </div>
                </div>
            </div>

            {/* Features & Specifications */}
            {product.features?.length > 0 && (
                <div className="mt-10">
                    <h2 className="text-xl font-semibold mb-2">Features</h2>
                    <ul className="list-disc list-inside text-gray-700">
                        {product.features.map((feature, idx) => (
                            <li key={idx}>{feature}</li>
                        ))}
                    </ul>
                </div>
            )}
            {product.specifications && Object.keys(product.specifications).length > 0 && (
                <div className="mt-6">
                    <h2 className="text-xl font-semibold mb-2">Specifications</h2>
                    <ul className="list-disc list-inside text-gray-700">
                        {Object.entries(product.specifications).map(([key, value]) => (
                            <li key={key}><span className="font-semibold capitalize">{key}:</span> {value}</li>
                        ))}
                    </ul>
                </div>
            )}

            {/* Reviews */}
            <div className="mt-10">
                <h2 className="text-xl font-semibold mb-4">Customer Reviews</h2>
                {product.reviews.length === 0 ? (
                    <div className="text-gray-500">No reviews yet.</div>
                ) : (
                    <div className="space-y-4">
                        {product.reviews.map((review, idx) => (
                            <div key={idx} className="bg-white rounded-lg shadow p-4">
                                <div className="flex items-center gap-2 mb-1">
                                    <FiStar className="text-yellow-400" />
                                    <span className="font-semibold">{review.rating}</span>
                                    <span className="text-gray-600 text-sm ml-2">{review.user?.firstName} {review.user?.lastName}</span>
                                    <span className="text-gray-400 text-xs ml-auto">{new Date(review.date).toLocaleDateString()}</span>
                                </div>
                                <div className="text-gray-700 text-sm">{review.comment}</div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductDetail; 