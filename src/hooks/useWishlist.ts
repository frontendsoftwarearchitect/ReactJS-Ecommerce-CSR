import { useEffect, useCallback } from "react";
import {
  addToWishlist as addToWishlistAction,
  removeFromWishlist as removeFromWishlistAction,
  clearWishlist as clearWishlistAction,
} from "../store/features/wishlistSlice";
import type { ProductPayload } from "../types/product";
import { useAppDispatch, useAppSelector } from "../store/hookStore";

export const useWishlist = () => {
  const dispatch = useAppDispatch();
  const wishlistItems = useAppSelector((state) => state.wishlist.items);

  useEffect(() => {
    localStorage.setItem("Wishlist", JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  const addToWishlist = useCallback(
    (item: ProductPayload) => {
      dispatch(addToWishlistAction(item));
    },
    [dispatch],
  );

  const removeFromWishlist = useCallback(
    (id: number) => {
      dispatch(removeFromWishlistAction(id));
    },
    [dispatch],
  );

  const clearWishlist = useCallback(() => {
    dispatch(clearWishlistAction());
  }, [dispatch]);

  const totalItems = wishlistItems.length;

  return {
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    clearWishlist,
    totalItems,
  };
};
