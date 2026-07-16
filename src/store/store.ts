import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./features/productsSlice";
import categoryProductsReducer from "./features/categoryProductsSlice";
import categoriesReducer from "./features/categoriesSlice";

export const store = configureStore({
  reducer: {
    products: productsReducer,
    categoryProducts: categoryProductsReducer,
    categories: categoriesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
