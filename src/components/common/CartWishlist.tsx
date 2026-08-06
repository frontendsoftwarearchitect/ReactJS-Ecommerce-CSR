import { BiHeart } from "react-icons/bi";
import { CgShoppingCart } from "react-icons/cg";
import { Link } from "react-router";
import { useCart } from "../../hooks/useCart";
import { useWishlist } from "../../hooks/useWishlist";

export const CartWishlist = () => {
  const { wishlistItems } = useWishlist();
  const { cartItems } = useCart();
  return (
    <>
      <div className="actionButtons">
        <button type="button" className="button-icon">
          <Link to="/wishlist">
            <BiHeart />
            {wishlistItems.length > 0 ? (
              <span>{wishlistItems.length}</span>
            ) : null}
          </Link>
        </button>
        <button type="button" className="button-icon">
          <Link to="/cart">
            <CgShoppingCart />
            {cartItems.length > 0 ? <span>{cartItems.length}</span> : null}
          </Link>
        </button>
      </div>
    </>
  );
};
