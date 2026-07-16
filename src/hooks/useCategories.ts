import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/hookStore";
import { fetchAllCategories } from "../store/features/categoriesSlice";

export const useCategories = () => {
  const dispatch = useAppDispatch();
  const {
    items: categories,
    loading,
    error,
  } = useAppSelector((state) => state.categories);

  useEffect(() => {
    dispatch(fetchAllCategories());
  }, [dispatch]);

  return { categories, loading, error };
};
