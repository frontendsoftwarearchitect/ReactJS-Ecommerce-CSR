import { BiSearch } from "react-icons/bi";
import { Link } from "react-router";
import { useSearchProducts } from "../../hooks/useSearchProducts";

export const SearchProducts = () => {
  const {
    searchTerm,
    setSearchTerm,
    suggestions,
    suggestionsLoading,
    handleSearchSubmit,
  } = useSearchProducts();

  const hasSuggestions = suggestions.length > 0;

  return (
    <div className="searchWrap">
      <form onSubmit={handleSearchSubmit}>
        <input
          type="text"
          name="search"
          value={searchTerm}
          placeholder="Search for Products, Brands and More ..."
          onChange={(event) => setSearchTerm(event.target.value)}
          autoComplete="off"
          aria-autocomplete="list"
          aria-expanded={hasSuggestions}
          aria-controls="suggestions-listbox"
        />
        <button type="submit" className="searchIcon">
          <BiSearch />
        </button>
        {suggestionsLoading && (
          <div className="suggsionAutocomplate">
            <ul id="suggestions-listbox" role="listbox">
              <li className="suggestionLoading">Loading suggestions ...</li>
            </ul>
          </div>
        )}
        {!suggestionsLoading && hasSuggestions && (
          <div className="suggsionAutocomplate">
            <ul id="suggestions-listbox" role="listbox">
              {suggestions.map((item) => (
                <li key={item.id}>
                  <Link to={`/product-details/${item.id}`}>
                    <BiSearch className="suggsionIcon" />
                    <span>{item.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </form>
    </div>
  );
};
