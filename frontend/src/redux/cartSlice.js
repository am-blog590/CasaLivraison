import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        items: [], // { menuItem, quantity, price }
        restaurantId: null, // Can only order from one restaurant at a time
        totalAmount: 0,
    },
    reducers: {
        addToCart: (state, action) => {
            const { menuItem, quantity, restaurantId } = action.payload;

            // Check if ordering from a different restaurant
            if (state.restaurantId && state.restaurantId !== restaurantId) {
                // Reset cart if simplified logic, or warn user. Let's reset for simplicity.
                state.items = [];
                state.totalAmount = 0;
            }
            state.restaurantId = restaurantId;

            const existingItem = state.items.find(item => item.menuItem.id === menuItem.id);
            if (existingItem) {
                existingItem.quantity += quantity;
            } else {
                state.items.push({ menuItem, quantity, price: menuItem.price });
            }

            state.totalAmount = state.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        },
        removeFromCart: (state, action) => {
            const { menuItemId } = action.payload;
            state.items = state.items.filter(item => item.menuItem.id !== menuItemId);

            if (state.items.length === 0) {
                state.restaurantId = null;
                state.totalAmount = 0;
            } else {
                state.totalAmount = state.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            }
        },
        clearCart: (state) => {
            state.items = [];
            state.restaurantId = null;
            state.totalAmount = 0;
        }
    },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
