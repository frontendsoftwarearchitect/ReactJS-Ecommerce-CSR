import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { WishlistItem } from "../../types/wishlist";
import type { ProductPayload } from "../../types/product";

interface WishlistState {
  items: WishlistItem[];
}

const loadWishlistFromStorage = (): WishlistItem[] => {
  try {
    const saved = localStorage.getItem("Wishlist");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const initialState: WishlistState = {
  items: loadWishlistFromStorage(),
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    addToWishlist(state, action: PayloadAction<ProductPayload>) {
      const exists = state.items.some((item) => item.id === action.payload.id);
      if (!exists) {
        const { id, title, description, price, thumbnail } = action.payload;
        state.items.push({ id, title, description, price, thumbnail });
      }
    },
    removeFromWishlist(state, action: PayloadAction<number>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    clearWishlist(state) {
      state.items = [];
    },
  },
});

export const { addToWishlist, removeFromWishlist, clearWishlist } =
  wishlistSlice.actions;
export default wishlistSlice.reducer;
