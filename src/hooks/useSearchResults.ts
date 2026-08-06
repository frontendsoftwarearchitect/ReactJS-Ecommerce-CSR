import { useCallback, useEffect } from "react";
import { useLocation } from "react-router";
import { fetchSearchResults } from "../store/features/searchProductsSlice";
import { useAppDispatch, useAppSelector } from "../store/hookStore";

export const useSearchResults = () => {
  const dispatch = useAppDispatch();
  const location = useLocation();

  const query = new URLSearchParams(location.search).get("query")?.trim() ?? "";

  const { results, resultsLoading, resultsError } = useAppSelector((state) => ({
    results: state.searchProducts.results,
    resultsLoading: state.searchProducts.resultsLoading,
    resultsError: state.searchProducts.resultsError,
  }));

  useEffect(() => {
    if (query) {
      dispatch(fetchSearchResults(query));
    }
  }, [dispatch, query]);

  const retry = useCallback(() => {
    if (query) {
      dispatch(fetchSearchResults(query));
    }
  }, [dispatch, query]);

  return {
    results,
    loading: resultsLoading,
    error: resultsError,
    retry,
    query,
  };
};
