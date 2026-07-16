import { useEffect, useState } from "react";
import { LuChevronDown, LuChevronRight, LuMenu } from "react-icons/lu";
import { Link, useLocation } from "react-router";
import { useCategories } from "../../hooks/useCategories";

export const AllCategories = () => {
  const location = useLocation();
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const { categories, loading, error } = useCategories();

  useEffect(() => {
    setIsCategoryOpen(false);
  }, [location.pathname]);

  if (loading) {
    return (
      <div className="categoriesNav">
        <div className="categoryBtn">
          <span className="categoryIcon">
            <LuMenu />
            Loading...
          </span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="categoriesNav">
        <div className="categoryBtn">
          <span className="categoryIcon">
            <LuMenu />
            Failed to load categories
          </span>
        </div>
      </div>
    );
  }

  if (categories.length === 0) {
    return (
      <div className="categoriesNav">
        <div className="categoryBtn">
          <span className="categoryIcon">
            <LuMenu />
            No categories available
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="categoriesNav">
      <div
        className={`categoryBtn ${isCategoryOpen ? "active" : ""}`}
        onClick={() => setIsCategoryOpen(!isCategoryOpen)}
      >
        <span className="categoryIcon">
          <LuMenu />
          All Categories
        </span>
        <span>
          <LuChevronDown />
        </span>
      </div>
      <ul className={`category ${isCategoryOpen ? "active" : ""}`}>
        {categories.map((category) => (
          <li key={category.slug}>
            <Link to={`category/${category.slug}`}>
              <LuChevronRight /> {category.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
