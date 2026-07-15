import { Link } from "react-router";
import logo from "../../assets/logo.svg";
export const Logo = () => {
  return (
    <>
      <div className="logo animate__animated animate__bounceInLeft">
        <Link to={"/"}>
          <img src={logo} alt="Wishlistrs" title="Wishlistrs" />
        </Link>
      </div>
    </>
  );
};
