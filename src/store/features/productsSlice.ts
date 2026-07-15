import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { Product, CategoriesProducts } from "../../types/product";
import type { RootState } from "../store";

interface ProductsState {
  categories: CategoriesProducts;
  loading: boolean;
  error: string | null;
  product: Product | null;
  productLoading: boolean;
  productError: string | null;
  relatedProducts: Product[];
  relatedLoading: boolean;
  relatedError: string | null;
}

const initialState: ProductsState = {
  categories: {},
  loading: false,
  error: null,
  product: null,
  productLoading: false,
  productError: null,
  relatedProducts: [],
  relatedLoading: false,
  relatedError: null,
};

export const fetchCategoryProducts = createAsyncThunk<
  CategoriesProducts,
  string[],
  { rejectValue: string; state: RootState }
>("products/fetchCategoryProducts", async (categories, { rejectWithValue }) => {
  try {
    const results = await Promise.all(
      categories.map(async (category) => {
        const response = await axios.get<{ products: Product[] }>(
          `https://dummyjson.com/products/category/${category}`,
        );
        return { [category]: response.data.products };
      }),
    );
    return Object.assign({}, ...results);
  } catch (error) {
    if (error instanceof Error) {
      return rejectWithValue(error.message);
    }
    return rejectWithValue("Failed to fetch products");
  }
});

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    clearProductDetails: (state) => {
      state.product = null;
      state.productLoading = false;
      state.productError = null;
      state.relatedProducts = [];
      state.relatedLoading = false;
      state.relatedError = null;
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
        state.categories = action.payload;
      })
      .addCase(fetchCategoryProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "An unknown error occurred";
      });
  },
});

export const { clearProductDetails } = productsSlice.actions;
export default productsSlice.reducer;
