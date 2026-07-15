import { BiHeart } from "react-icons/bi";
import { CgShoppingCart } from "react-icons/cg";
import { Link } from "react-router";

export const CartWishlist = () => {
  return (
    <>
      <div className="actionButtons">
        <button type="button" className="button-icon">
          <Link to="/wishlist">
            <BiHeart />
            <span>5</span>
          </Link>
        </button>
        <button type="button" className="button-icon">
          <Link to="/cart">
            <CgShoppingCart />
            <span>5</span>
          </Link>
        </button>
      </div>
    </>
  );
};
