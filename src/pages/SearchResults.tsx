import { ProductCard } from "../components/products/ProductCard";
import { useSearchResults } from "../hooks/useSearchResults";

export const SearchResults = () => {
  const { results, loading, error, retry, query } = useSearchResults();

  return (
    <section className="innerWrapper">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <h1>Search Results For : {query}</h1>
            <div className="innerCategoryList">
              {loading ? (
                <p>Loading ...</p>
              ) : error ? (
                <>
                  <p>{error}</p>
                  <button type="button" onClick={retry}>
                    Retry
                  </button>
                </>
              ) : results.length > 0 ? (
                results.map((item) => <ProductCard item={item} key={item.id} />)
              ) : (
                <p>No Result Found</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
