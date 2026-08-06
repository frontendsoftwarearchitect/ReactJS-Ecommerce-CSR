import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./features/productsSlice";
import categoryProductsReducer from "./features/categoryProductsSlice";
import categoriesReducer from "./features/categoriesSlice";
import cartReducer from "./features/cartSlice";
import wishlistReducer from "./features/wishlistSlice";
import searchProductsReducer from "./features/searchProductsSlice";

export const store = configureStore({
  reducer: {
    products: productsReducer,
    categoryProducts: categoryProductsReducer,
    categories: categoriesReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
    searchProducts: searchProductsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
