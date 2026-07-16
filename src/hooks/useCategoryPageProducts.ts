import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/hookStore";
import {
  fetchCategoryProducts,
  clearCategoryProducts,
} from "../store/features/categoryProductsSlice";

export const useCategoryPageProducts = (category: string | undefined) => {
  const dispatch = useAppDispatch();
  const { products, total, loading, error } = useAppSelector(
    (state) => state.categoryProducts,
  );

  useEffect(() => {
    if (!category) return;
    dispatch(clearCategoryProducts());
    dispatch(fetchCategoryProducts(category));
  }, [dispatch, category]);

  const handleRetry = () => {
    if (category) {
      dispatch(fetchCategoryProducts(category));
    }
  };

  return { products, total, loading, error, handleRetry };
};
