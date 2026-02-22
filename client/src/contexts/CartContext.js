import React, { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

const initialState = {
    items: JSON.parse(localStorage.getItem('cart')) || [],
    total: 0,
    itemCount: 0
};

const cartReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_ITEM':
            const existingItem = state.items.find(item => item._id === action.payload._id);
            if (existingItem) {
                return {
                    ...state,
                    items: state.items.map(item =>
                        item._id === action.payload._id
                            ? { ...item, quantity: item.quantity + action.payload.quantity }
                            : item
                    )
                };
            } else {
                return {
                    ...state,
                    items: [...state.items, action.payload]
                };
            }

        case 'UPDATE_QUANTITY':
            return {
                ...state,
                items: state.items.map(item =>
                    item._id === action.payload.id
                        ? { ...item, quantity: action.payload.quantity }
                        : item
                )
            };

        case 'REMOVE_ITEM':
            return {
                ...state,
                items: state.items.filter(item => item._id !== action.payload)
            };

        case 'CLEAR_CART':
            return {
                ...state,
                items: [],
                total: 0,
                itemCount: 0
            };

        case 'CALCULATE_TOTALS':
            const total = state.items.reduce((sum, item) => {
                const price = item.discount > 0
                    ? item.price - (item.price * item.discount / 100)
                    : item.price;
                return sum + (price * item.quantity);
            }, 0);

            const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0);

            return {
                ...state,
                total,
                itemCount
            };

        default:
            return state;
    }
};

export const CartProvider = ({ children }) => {
    const [state, dispatch] = useReducer(cartReducer, initialState);

    // Calculate totals whenever items change
    useEffect(() => {
        dispatch({ type: 'CALCULATE_TOTALS' });
    }, [state.items]);

    // Save cart to localStorage whenever items change
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(state.items));
    }, [state.items]);

    // Add item to cart
    const addToCart = (product, quantity = 1) => {
        const cartItem = {
            _id: product._id,
            name: product.name,
            price: product.price,
            discount: product.discount || 0,
            image: product.images[0]?.url || '',
            quantity,
            stock: product.stock
        };

        dispatch({ type: 'ADD_ITEM', payload: cartItem });
    };

    // Update item quantity
    const updateQuantity = (id, quantity) => {
        if (quantity <= 0) {
            removeFromCart(id);
        } else {
            dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
        }
    };

    // Remove item from cart
    const removeFromCart = (id) => {
        dispatch({ type: 'REMOVE_ITEM', payload: id });
    };

    // Clear cart
    const clearCart = () => {
        dispatch({ type: 'CLEAR_CART' });
    };

    // Get cart item by ID
    const getCartItem = (id) => {
        return state.items.find(item => item._id === id);
    };

    // Check if item is in cart
    const isInCart = (id) => {
        return state.items.some(item => item._id === id);
    };

    // Get cart items for checkout
    const getCheckoutItems = () => {
        return state.items.map(item => ({
            product: item._id,
            quantity: item.quantity
        }));
    };

    const value = {
        items: state.items,
        total: state.total,
        itemCount: state.itemCount,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        getCartItem,
        isInCart,
        getCheckoutItems
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}; 