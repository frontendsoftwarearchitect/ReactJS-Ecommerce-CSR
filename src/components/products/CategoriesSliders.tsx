import { useCategoriesProducts } from "../../hooks/useCategoriesProducts";
import { ProductCardLoading } from "../../loading/ProductCardLoading";
import { ProductsWrapper } from "./ProductsWrapper";

export const CategoriesSliders = () => {
  const { categories, loading, error } = useCategoriesProducts();

  const categoryKeys = Object.keys(categories);

  if (loading) {
    return (
      <>
        <article className="productCardWrap">
          <div className="container">
            <div className="row align-items-center">
              {categoryKeys.map(() => (
                <div className="col-md-3">
                  <ProductCardLoading />
                </div>
              ))}
            </div>
          </div>
        </article>
      </>
    );
  }

  if (error) {
    return <p>{error}</p>;
  }

  // if (categoryKeys.length === 0) {
  //   return <p>No products available.</p>;
  // }

  return (
    <>
      {categoryKeys.map((category) => (
        <ProductsWrapper
          data={categories[category]}
          title={category.replaceAll("-", " ")}
          key={category}
        />
      ))}
    </>
  );
};
