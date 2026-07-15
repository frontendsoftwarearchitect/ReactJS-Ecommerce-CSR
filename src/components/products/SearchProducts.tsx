import { BiSearch } from "react-icons/bi";

export const SearchProducts = () => {
  return (
    <>
      <div className="searchWrap">
        <form>
          <input
            type="text"
            name="search"
            placeholder="Search for Products, Brands and More ..."
          />
          <button type="submit" className="searchIcon">
            <BiSearch />
          </button>
        </form>
      </div>
    </>
  );
};
