import { Link, useLocation } from "react-router";

const NavLinks = [
  {
    id: 1,
    title: "For You",
    href: "/",
  },
  {
    id: 2,
    title: "Mobile",
    href: "/category/smartphones",
  },
  {
    id: 3,
    title: "Mens Shirts",
    href: "/category/mens-shirts",
  },
  {
    id: 4,
    title: "Watches",
    href: "/category/mens-watches",
  },
  {
    id: 5,
    title: "Laptops",
    href: "/category/laptops",
  },
  {
    id: 6,
    title: "Beauty",
    href: "/category/beauty",
  },
];
export const Navbar = () => {
  const { pathname } = useLocation();
  return (
    <>
      <div className="navLinks">
        <ul>
          {NavLinks.map((item) => {
            const { title, id, href } = item;
            const isActive = pathname === href;
            return (
              <li key={id}>
                <Link
                  to={href}
                  className={isActive ? "navlink active" : "navlink"}
                >
                  {title}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
};
