import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { Product, ProductsResponse } from "../../types/product";
import type { RootState } from "../store";

interface SearchProductsState {
  suggestions: Product[];
  suggestionsLoading: boolean;
  suggestionsError: string | null;
  results: Product[];
  resultsLoading: boolean;
  resultsError: string | null;
}

const initialState: SearchProductsState = {
  suggestions: [],
  suggestionsLoading: false,
  suggestionsError: null,
  results: [],
  resultsLoading: false,
  resultsError: null,
};

export const fetchSearchSuggestions = createAsyncThunk<
  Product[],
  string,
  { rejectValue: string; state: RootState }
>(
  "searchProducts/fetchSearchSuggestions",
  async (term, { rejectWithValue }) => {
    try {
      const response = await axios.get<ProductsResponse>(
        `https://dummyjson.com/products/search?q=${term}&limit=5`,
      );
      return response.data.products;
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue("Failed to fetch search suggestions");
    }
  },
);

export const fetchSearchResults = createAsyncThunk<
  Product[],
  string,
  { rejectValue: string; state: RootState }
>("searchProducts/fetchSearchResults", async (query, { rejectWithValue }) => {
  try {
    const response = await axios.get<ProductsResponse>(
      `https://dummyjson.com/products/search?q=${query}`,
    );
    return response.data.products;
  } catch (error) {
    if (error instanceof Error) {
      return rejectWithValue(error.message);
    }
    return rejectWithValue("Failed to fetch search results");
  }
});

const searchProductsSlice = createSlice({
  name: "searchProducts",
  initialState,
  reducers: {
    clearSearch: (state) => {
      state.suggestions = [];
      state.suggestionsLoading = false;
      state.suggestionsError = null;
      state.results = [];
      state.resultsLoading = false;
      state.resultsError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSearchSuggestions.pending, (state) => {
        state.suggestionsLoading = true;
        state.suggestionsError = null;
      })
      .addCase(fetchSearchSuggestions.fulfilled, (state, action) => {
        state.suggestionsLoading = false;
        state.suggestions = action.payload;
      })
      .addCase(fetchSearchSuggestions.rejected, (state, action) => {
        state.suggestionsLoading = false;
        state.suggestions = [];
        state.suggestionsError = action.payload ?? "An unknown error occurred";
      })
      .addCase(fetchSearchResults.pending, (state) => {
        state.resultsLoading = true;
        state.resultsError = null;
      })
      .addCase(fetchSearchResults.fulfilled, (state, action) => {
        state.resultsLoading = false;
        state.results = action.payload;
      })
      .addCase(fetchSearchResults.rejected, (state, action) => {
        state.resultsLoading = false;
        state.results = [];
        state.resultsError = action.payload ?? "An unknown error occurred";
      });
  },
});

export const { clearSearch } = searchProductsSlice.actions;
export default searchProductsSlice.reducer;
