import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

import type { RootState } from "../store";
import type { Product, ProductsResponse } from "../../types/product";

interface CategoryProductsState {
  products: Product[];
  total: number;
  loading: boolean;
  error: string | null;
}

const initialState: CategoryProductsState = {
  products: [],
  total: 0,
  loading: false,
  error: null,
};

export const fetchCategoryProducts = createAsyncThunk<
  ProductsResponse,
  string,
  { rejectValue: string; state: RootState }
>(
  "categoryProducts/fetchCategoryProducts",
  async (category, { rejectWithValue }) => {
    try {
      const response = await axios.get<ProductsResponse>(
        `https://dummyjson.com/products/category/${category}`,
      );
      return response.data;
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue("Failed to fetch category products");
    }
  },
);

const categoryProductsSlice = createSlice({
  name: "categoryProducts",
  initialState,
  reducers: {
    clearCategoryProducts: (state) => {
      state.products = [];
      state.total = 0;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategoryProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategoryProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload.products;
        state.total = action.payload.total;
      })
      .addCase(fetchCategoryProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "An unknown error occurred";
      });
  },
});

export const { clearCategoryProducts } = categoryProductsSlice.actions;
export default categoryProductsSlice.reducer;
