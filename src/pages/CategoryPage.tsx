import { useParams } from "react-router";
import { ProductCard } from "../components/products/ProductCard";
import { LuRefreshCw } from "react-icons/lu";
import { ProductCardLoading } from "../loading/ProductCardLoading";
import { useCategoryPageProducts } from "../hooks/useCategoryPageProducts";

export const CategoryPage = () => {
  const { category } = useParams();
  console.log(category);

  const { products, loading, error, handleRetry } =
    useCategoryPageProducts(category);

  // if (loading) return <p>Loading ...</p>;

  // if (error) {
  //   return (
  //     <p>
  //       {error}
  //       <button onClick={handleRetry}>
  //         <LuRefreshCw /> Retry
  //       </button>
  //     </p>
  //   );
  // }

  // if (!products.length) return <p>No products found in this category.</p>;

  return (
    <section className="innerWrapper">
      <div className="container">
        <div className="row">
          <h1>{category?.replaceAll("-", " ")}</h1>
          <div className="innerCategoryList">
            {loading ? (
              <>
                <ProductCardLoading />
                <ProductCardLoading />
                <ProductCardLoading />
                <ProductCardLoading />
              </>
            ) : error ? (
              <>
                <p>
                  {error}
                  <button onClick={handleRetry}>
                    <LuRefreshCw /> Retry
                  </button>
                </p>
              </>
            ) : (
              <>
                {products.map((item) => (
                  <ProductCard key={item.id} item={item} />
                ))}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
