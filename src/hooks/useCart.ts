import { useEffect, useCallback } from "react";

import {
  addToCart as addToCartAction,
  increaseQuantity as increaseQuantityAction,
  decreaseQuantity as decreaseQuantityAction,
  removeFromCart as removeFromCartAction,
  clearCart as clearCartAction,
} from "../store/features/cartSlice";
import type { ProductPayload } from "../types/product";
import { useAppDispatch, useAppSelector } from "../store/hookStore";

export const useCart = () => {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);

  useEffect(() => {
    localStorage.setItem("Cart Items", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = useCallback(
    (item: ProductPayload) => {
      dispatch(addToCartAction(item));
    },
    [dispatch],
  );

  const increaseQuantity = useCallback(
    (id: number) => {
      dispatch(increaseQuantityAction(id));
    },
    [dispatch],
  );

  const decreaseQuantity = useCallback(
    (id: number) => {
      dispatch(decreaseQuantityAction(id));
    },
    [dispatch],
  );

  const removeFromCart = useCallback(
    (id: number) => {
      dispatch(removeFromCartAction(id));
    },
    [dispatch],
  );

  const clearCart = useCallback(() => {
    dispatch(clearCartAction());
  }, [dispatch]);

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  return {
    cartItems,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    totalItems,
    totalPrice,
  };
};
