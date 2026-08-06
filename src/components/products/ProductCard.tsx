import { Link } from "react-router";
import { LuCheck, LuShoppingCart } from "react-icons/lu";

import { Suspense } from "react";
import { ProductCardLoading } from "../../loading/ProductCardLoading";
import { BiHeart } from "react-icons/bi";
import type { Product } from "../../types/product";
import { useCart } from "../../hooks/useCart";
import { useWishlist } from "../../hooks/useWishlist";
import { toast } from "react-toastify";

interface ProductCardProps {
  item: Pick<Product, "id" | "title" | "description" | "thumbnail" | "price">;
}

export const ProductCard = ({ item }: ProductCardProps) => {
  const { cartItems, addToCart } = useCart();
  const isInCart = cartItems.some((index) => index.id === item.id);

  const handleAddToCart = () => {
    addToCart(item);
  };

  const { wishlistItems, addToWishlist, removeFromWishlist } = useWishlist();
  const isInWishlist = wishlistItems.some((index) => index.id === item.id);

  const handleAddToWishlist = () => {
    if (isInWishlist) {
      removeFromWishlist(item.id);
      toast.error(`${item.title} Removed from Wishlist`);
    } else {
      addToWishlist(item);
      toast.success(`${item.title} Added to Wishlist`);
    }
  };

  const { id, title, description, thumbnail, price } = item;
  return (
    <>
      <Suspense fallback={<ProductCardLoading />}>
        <div className="productCard">
          <div className="cardImage">
            <Link to={`/product-details/${id}`}>
              <img src={thumbnail} alt={title} title={title} />
            </Link>
          </div>
          <div className="cardTitle">
            <h3>
              <Link to={`/product-details/${id}`}>{title}</Link>
            </h3>
            <p className="description">{description}</p>
          </div>
          <div className="cardPrice">$ {Number(price).toFixed(2)}</div>

          <span
            className={isInWishlist ? "wishIcon active" : "wishIcon"}
            onClick={handleAddToWishlist}
          >
            <BiHeart />
          </span>

          {isInCart ? (
            <>
              <button disabled>
                <LuCheck /> Added to cart
              </button>
            </>
          ) : (
            <>
              <button onClick={handleAddToCart}>
                <LuShoppingCart /> Add To Cart
              </button>
            </>
          )}
        </div>
      </Suspense>
    </>
  );
};
