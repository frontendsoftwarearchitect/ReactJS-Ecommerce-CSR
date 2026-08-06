import { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useAppDispatch, useAppSelector } from "../store/hookStore";
import {
  clearSearch,
  fetchSearchSuggestions,
} from "../store/features/searchProductsSlice";

const DEBOUNCE_DELAY = 500;

export const useSearchProducts = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const [searchTerm, setSearchTerm] = useState("");

  const { suggestions, suggestionsLoading, suggestionsError } = useAppSelector(
    (state) => ({
      suggestions: state.searchProducts.suggestions,
      suggestionsLoading: state.searchProducts.suggestionsLoading,
      suggestionsError: state.searchProducts.suggestionsError,
    }),
  );

  useEffect(() => {
    if (!searchTerm.trim()) {
      dispatch(clearSearch());
      return;
    }

    const debounce = setTimeout(() => {
      dispatch(fetchSearchSuggestions(searchTerm.trim()));
    }, DEBOUNCE_DELAY);

    return () => clearTimeout(debounce);
  }, [dispatch, searchTerm]);

  useEffect(() => {
    dispatch(clearSearch());
  }, [dispatch, location.pathname]);

  const clearSuggestions = useCallback(() => {
    dispatch(clearSearch());
  }, [dispatch]);

  const handleSearchSubmit = useCallback(
    (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (searchTerm.trim()) {
        navigate(`/search?query=${encodeURIComponent(searchTerm.trim())}`);
        setSearchTerm("");
        clearSuggestions();
      }
    },
    [navigate, searchTerm, clearSuggestions],
  );

  return {
    searchTerm,
    setSearchTerm,
    suggestions,
    suggestionsLoading,
    suggestionsError,
    clearSuggestions,
    handleSearchSubmit,
  };
};
