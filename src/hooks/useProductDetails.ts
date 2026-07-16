import { useEffect } from "react";

import {
  fetchProductDetails,
  fetchRelatedProducts,
  clearProductDetails,
} from "../store/features/productsSlice";
import { useAppDispatch, useAppSelector } from "../store/hookStore";

export const useProductDetails = (id: string | undefined) => {
  const dispatch = useAppDispatch();
  const {
    product,
    productLoading,
    productError,
    relatedProducts,
    relatedLoading,
    relatedError,
  } = useAppSelector((state) => state.products);

  useEffect(() => {
    if (!id) return;
    dispatch(clearProductDetails());
    dispatch(fetchProductDetails(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (product?.category) {
      dispatch(fetchRelatedProducts(product.category));
    }
  }, [dispatch, product?.category]);

  return {
    product,
    relatedProducts,
    productLoading,
    productError,
    relatedLoading,
    relatedError,
  };
};
