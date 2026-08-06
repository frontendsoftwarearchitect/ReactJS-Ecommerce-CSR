import { LuChevronRight, LuHeadset, LuMail, LuMapPin } from "react-icons/lu";
import { categories, information, usefulLinks } from "../../lib/FooterLinks";
import { Link } from "react-router";

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <>
      <footer className="footer">
        <section className="footerLinks">
          <div className="container">
            <div className="row">
              <div className="linkBlock">
                <h4>
                  <LuHeadset /> Got Questions?
                </h4>
                <div className="telNumber">
                  <span>(001) 0345-6789</span>
                  <span>(001) 0346-6530</span>
                </div>
                <div className="address">
                  <LuMapPin /> 184 Main Rd E, St Albans VIC 3021, FL-CA
                </div>
                <div className="email">
                  <LuMail /> contact@Wishlistrs.com
                </div>
              </div>

              <div className="linkBlock">
                <h4>Categories</h4>
                <ul>
                  {categories.map(({ id, title, url }) => (
                    <li key={id}>
                      <Link to={url}>
                        <LuChevronRight /> {title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="linkBlock">
                <h4>Information</h4>
                <ul>
                  {information.map(({ id, title, url }) => (
                    <li key={id}>
                      <Link to={url}>
                        <LuChevronRight /> {title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="linkBlock">
                <h4>Useful links</h4>
                <ul>
                  {usefulLinks.map(({ id, title, url }) => (
                    <li key={id}>
                      <Link to={url}>
                        <LuChevronRight /> {title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="copyright">
          <div className="container">
            <div className="row">
              <p>&copy; {currentYear}, All Rights Reserved by Wishlistrs</p>
            </div>
          </div>
        </section>
      </footer>
    </>
  );
};
