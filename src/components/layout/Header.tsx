import { AllCategories } from "../common/AllCategories";
import { CartWishlist } from "../common/CartWishlist";
import { Logo } from "../common/Logo";
import { Navbar } from "../common/Navbar";
import { SearchProducts } from "../products/SearchProducts";

export const Header = () => {
  return (
    <header className="header">
      <article className="topWrap">
        <div className="container">
          <div className="row">
            <Logo />
            <SearchProducts />
            <CartWishlist />
          </div>
        </div>
      </article>
      <nav className="navbar">
        <div className="container">
          <div className="row">
            <AllCategories />
            <Navbar />
          </div>
        </div>
      </nav>
    </header>
  );
};
