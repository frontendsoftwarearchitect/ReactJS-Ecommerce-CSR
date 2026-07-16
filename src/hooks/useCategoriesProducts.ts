import { useEffect } from "react";

import { fetchCategoryProducts } from "../store/features/productsSlice";
import { useAppDispatch, useAppSelector } from "../store/hookStore";

const categoryList = [
  "smartphones",
  "mobile-accessories",
  "beauty",
  "groceries",
  "laptops",
  "womens-jewellery",
];

export const useCategoriesProducts = () => {
  const dispatch = useAppDispatch();
  const { categories, loading, error } = useAppSelector(
    (state) => state.products,
  );

  useEffect(() => {
    dispatch(fetchCategoryProducts(categoryList));
  }, [dispatch]);

  return { categories, loading, error };
};
