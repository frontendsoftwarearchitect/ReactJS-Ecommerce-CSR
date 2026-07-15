import { Link } from "react-router";
import { LuShoppingCart } from "react-icons/lu";

import { Suspense } from "react";
import { ProductCardLoading } from "../../loading/ProductCardLoading";
import { BiHeart } from "react-icons/bi";
import type { Product } from "../../types/product";

interface ProductCardProps {
  item: Pick<Product, "id" | "title" | "description" | "thumbnail" | "price">;
}

export const ProductCard = ({ item }: ProductCardProps) => {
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

          <span className="wishIcon">
            <BiHeart />
          </span>

          <button>
            <LuShoppingCart /> Add To Cart
          </button>
        </div>
      </Suspense>
    </>
  );
};
