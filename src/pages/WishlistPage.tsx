import { ProductCard } from "../components/products/ProductCard";
import { useWishlist } from "../hooks/useWishlist";
import type { WishlistItem } from "../types/wishlist";

export const WishlistPage = () => {
  const { wishlistItems } = useWishlist();
  return (
    <>
      <section className="innerWrapper">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="innerCategoryList">
                {wishlistItems.length === 0 ? (
                  <>
                    <p>No product yet.</p>
                  </>
                ) : (
                  <>
                    {wishlistItems.map((item: WishlistItem) => (
                      <ProductCard item={item} key={item.id} />
                    ))}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
