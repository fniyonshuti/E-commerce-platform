import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/products/ProductCard';

const categories = [
    { label: 'All', value: '' },
    { label: 'Office Chairs', value: 'office-chairs' },
    { label: 'Office Desks', value: 'office-desks' },
    { label: 'Conference Tables', value: 'conference-tables' },
    { label: 'Dining Tables', value: 'dining-tables' },
    { label: 'Storage', value: 'storage' },
    { label: 'Accessories', value: 'accessories' },
];

const ratings = [5, 4, 3, 2, 1];

const Products = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [products, setProducts] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(true);

    // Filters
    const [category, setCategory] = useState(searchParams.get('category') || '');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [rating, setRating] = useState('');
    const [search, setSearch] = useState(searchParams.get('search') || '');

    useEffect(() => {
        setCategory(searchParams.get('category') || '');
        setSearch(searchParams.get('search') || '');
    }, [searchParams]);

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const params = {
                    page: currentPage,
                    limit: 12,
                };
                if (category) params.category = category;
                if (minPrice) params.minPrice = minPrice;
                if (maxPrice) params.maxPrice = maxPrice;
                if (rating) params.rating = rating;
                if (search) params.search = search;
                const res = await axios.get('/api/products', { params });
                setProducts(res.data.products);
                setTotalPages(res.data.totalPages);
            } catch (err) {
                setProducts([]);
                setTotalPages(1);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
        // eslint-disable-next-line
    }, [category, minPrice, maxPrice, rating, search, currentPage]);

    const handleFilter = (e) => {
        e.preventDefault();
        setCurrentPage(1);
        setSearchParams({
            ...(category && { category }),
            ...(search && { search }),
        });
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-10">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">Browse Furniture</h1>
            <form onSubmit={handleFilter} className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
                {/* Category Filter */}
                <select
                    className="input-field"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    {categories.map((cat) => (
                        <option key={cat.value} value={cat.value}>{cat.label}</option>
                    ))}
                </select>
                {/* Price Filter */}
                <input
                    type="number"
                    className="input-field"
                    placeholder="Min Price"
                    value={minPrice}
                    min={0}
                    onChange={(e) => setMinPrice(e.target.value)}
                />
                <input
                    type="number"
                    className="input-field"
                    placeholder="Max Price"
                    value={maxPrice}
                    min={0}
                    onChange={(e) => setMaxPrice(e.target.value)}
                />
                {/* Rating Filter */}
                <select
                    className="input-field"
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                >
                    <option value="">All Ratings</option>
                    {ratings.map((r) => (
                        <option key={r} value={r}>{r} & up</option>
                    ))}
                </select>
                {/* Search */}
                <input
                    type="text"
                    className="input-field"
                    placeholder="Search..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <button type="submit" className="btn-primary md:col-span-5 mt-2">Apply Filters</button>
            </form>

            {/* Product Grid */}
            {loading ? (
                <div className="text-center py-12">Loading...</div>
            ) : products.length === 0 ? (
                <div className="text-center py-12 text-gray-500">No products found.</div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <ProductCard key={product._id} product={product} />
                    ))}
                </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex justify-center mt-10 space-x-2">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <button
                            key={page}
                            onClick={() => handlePageChange(page)}
                            className={`px-4 py-2 rounded-lg border ${page === currentPage ? 'bg-primary-600 text-white' : 'bg-white text-gray-700 hover:bg-primary-50'} transition-colors`}
                        >
                            {page}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Products; 