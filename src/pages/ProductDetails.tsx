import { useState } from "react";
import {
  LuCalendarSync,
  LuShieldCheck,
  LuShoppingCart,
  LuTruck,
  LuRefreshCw,
  LuCheck,
} from "react-icons/lu";
import { useParams } from "react-router";
import { useProductDetails } from "../hooks/useProductDetails";

import { fetchProductDetails } from "../store/features/productsSlice";
import { ProductsWrapper } from "../components/products/ProductsWrapper";
import { ProductDetailsLoading } from "../loading/ProductDetailsLoading";
import { ProductCardLoading } from "../loading/ProductCardLoading";
import { useCart } from "../hooks/useCart";
import { useAppDispatch } from "../store/hookStore";
import { RatingStars } from "../components/products/RatingStars";

export const ProductDetails = () => {
  const { id } = useParams();
  const { cartItems, addToCart } = useCart();
  const dispatch = useAppDispatch();
  const {
    product,
    relatedProducts,
    productLoading,
    productError,
    relatedLoading,
  } = useProductDetails(id);

  const [activeImage, setActiveImage] = useState("");

  if (
    product?.images?.length &&
    (!activeImage || !product.images.includes(activeImage))
  ) {
    setActiveImage(product.images[0]);
  }

  if (productLoading) return <ProductDetailsLoading />;
  if (productError)
    return (
      <p>
        {productError}
        <button onClick={() => id && dispatch(fetchProductDetails(id))}>
          <LuRefreshCw /> Retry
        </button>
      </p>
    );
  if (!product) return <p>Product Not Found!</p>;

  const isInCart = cartItems.some((index) => index.id === product.id);

  const handleAddToCart = () => {
    addToCart(product);
  };

  const {
    title,
    brand,
    availabilityStatus,
    rating,
    price,
    discountPercentage,
    shippingInformation,
    returnPolicy,
    warrantyInformation,
    description,
    sku,
    images,
    dimensions,
  } = product;

  return (
    <>
      <section className="productDetailsWrap">
        <div className="container">
          <div className="row">
            <div className="col-lg-5 col-md-12">
              <article className="productGallery">
                <div className="largeImage">
                  <img src={activeImage} alt={title} title={title} />
                </div>
                <div className="thumbImage">
                  {images?.map((img, index) => (
                    <img
                      key={index}
                      src={img}
                      alt={title}
                      title={title}
                      className={activeImage === img ? "active-thumb" : ""}
                      onClick={() => setActiveImage(img)}
                    />
                  ))}
                </div>
              </article>
            </div>
            <div className="col-lg-7 col-md-12">
              <div className="productDetailsInfo">
                <div className="titleBox">
                  <h2>{title}</h2>
                  <div className="brandInStockRate">
                    <RatingStars rating={rating} />
                  </div>
                </div>
                <div className="discountPrice">
                  <span className="discount">
                    - {Number(discountPercentage).toFixed(2)} % OFF
                  </span>
                  <span className="price">$ {Number(price).toFixed(2)}</span>
                </div>
                <div className="description">{description}</div>
                <div className="reletedInfo">
                  <div className="infoBox">
                    <div className="icon">
                      <LuTruck />
                    </div>
                    <p>{shippingInformation}</p>
                  </div>
                  <div className="infoBox">
                    <div className="icon">
                      <LuCalendarSync />
                    </div>
                    <p>{returnPolicy}</p>
                  </div>
                  <div className="infoBox">
                    <div className="icon">
                      <LuShieldCheck />
                    </div>
                    <p>{warrantyInformation}</p>
                  </div>
                </div>
                <div className="productDimensions">
                  <div className="title">Product Dimensions</div>
                  <ul>
                    <li>
                      <span className="heading">Width:</span>
                      <span className="info">{dimensions.width}</span>
                    </li>
                    <li>
                      <span className="heading">Height:</span>
                      <span className="info">{dimensions.height}</span>
                    </li>
                    <li>
                      <span className="heading">Depth:</span>
                      <span className="info">{dimensions.depth}</span>
                    </li>
                    <li>
                      <span className="heading">SKU:</span>
                      <span className="info">{sku}</span>
                    </li>
                    <li>
                      <span className="heading">Brand:</span>
                      <span className="info">{brand}</span>
                    </li>
                    <li>
                      <span className="heading">Stock:</span>
                      <span className="info">{availabilityStatus}</span>
                    </li>
                  </ul>
                </div>

                <div className="detailsAction">
                  <div className="buyNowButton">
                    <button>Buy Now</button>
                  </div>

                  <div className="addCartButton">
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
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {relatedLoading ? (
        <>
          <article className="productCardWrap">
            <div className="container">
              <div className="row align-items-center">
                <div className="col-md-3">
                  <ProductCardLoading />
                </div>
                <div className="col-md-3">
                  <ProductCardLoading />
                </div>
                <div className="col-md-3">
                  <ProductCardLoading />
                </div>
                <div className="col-md-3">
                  <ProductCardLoading />
                </div>
              </div>
            </div>
          </article>
        </>
      ) : (
        <ProductsWrapper
          data={relatedProducts}
          title={product.category.replaceAll("-", " ")}
          key={product.category}
        />
      )}
    </>
  );
};
