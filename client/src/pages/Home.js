import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/products/ProductCard';

const featuredCategories = [
    { name: 'Office Chairs', category: 'office-chairs', image: '/images/office-chairs.jpg' },
    { name: 'Office Desks', category: 'office-desks', image: '/images/office-desks.jpg' },
    { name: 'Conference Tables', category: 'conference-tables', image: '/images/conference-tables.jpg' },
    { name: 'Dining Tables', category: 'dining-tables', image: '/images/dining-tables.jpg' },
];

const Home = () => {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFeatured = async () => {
            try {
                const res = await axios.get('/api/products/featured');
                setFeaturedProducts(res.data);
            } catch (err) {
                setFeaturedProducts([]);
            } finally {
                setLoading(false);
            }
        };
        fetchFeatured();
    }, []);

    return (
        <div>
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-primary-50 to-primary-100 py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-10">
                    <div className="flex-1 space-y-6">
                        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
                            Premium Office & Table Furniture
                        </h1>
                        <p className="text-lg text-gray-700 mb-6">
                            Discover comfort, style, and productivity with our curated collection of office chairs, desks, and tables. Perfect for modern workspaces and homes.
                        </p>
                        <div className="flex space-x-4">
                            <Link to="/products" className="btn-primary text-lg">Shop Now</Link>
                            <Link to="/about" className="btn-outline text-lg">Learn More</Link>
                        </div>
                    </div>
                    <div className="flex-1 flex justify-center">
                        <img src="/images/hero-furniture.png" alt="Office Furniture" className="w-full max-w-md rounded-xl shadow-lg" />
                    </div>
                </div>
            </section>

            {/* Featured Collections */}
            <section className="max-w-7xl mx-auto px-4 py-16">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">Featured Collections</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                    {featuredCategories.map((cat) => (
                        <Link
                            key={cat.category}
                            to={`/products?category=${cat.category}`}
                            className="group block rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all bg-white"
                        >
                            <img src={cat.image} alt={cat.name} className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-300" />
                            <div className="p-4 text-center">
                                <span className="text-lg font-semibold text-gray-800 group-hover:text-primary-600 transition-colors">{cat.name}</span>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Featured Products */}
                <h3 className="text-xl font-semibold text-gray-800 mb-6">Best Sellers</h3>
                {loading ? (
                    <div className="text-center py-8">Loading...</div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                        {featuredProducts.map((product) => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>
                )}
            </section>

            {/* Call to Action */}
            <section className="bg-primary-600 py-12 mt-16">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Upgrade Your Workspace Today</h2>
                    <p className="text-primary-100 mb-6">Shop our exclusive range of ergonomic office furniture and transform your productivity.</p>
                    <Link to="/products" className="btn-secondary text-lg">Browse All Products</Link>
                </div>
            </section>
        </div>
    );
};

export default Home; 