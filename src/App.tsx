import { BrowserRouter, Route, Routes } from "react-router";

import { HomePage } from "./pages/HomePage";
import { RootLayout } from "./components/layout/RootLayout";
import { ProductDetails } from "./pages/ProductDetails";
import { CategoryPage } from "./pages/CategoryPage";
import { CartPage } from "./pages/CartPage";
import { SearchResults } from "./pages/SearchResults";
import { NotFound404 } from "./pages/NotFound404";
import { WishlistPage } from "./pages/WishlistPage";

export const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<RootLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/product-details/:id" element={<ProductDetails />} />
            <Route path="/category/:category" element={<CategoryPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="*" element={<NotFound404 />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};
