import { LuShoppingCart } from "react-icons/lu";

export const BestSelling = () => {
  return (
    <>
      <section className="bestSellingWrap">
        <div className="container">
          <div className="row">
            <ul className="sellBgBox">
              <li className="sellBg1">
                <h2>Galaxy S10 Lite</h2>
                <p>Save up to 25%</p>
                <button>
                  <LuShoppingCart /> Buy Now
                </button>
              </li>
              <li className="sellBg2">
                <h2>New SmartWatch</h2>
                <p>Save up to 35%</p>
                <button>
                  <LuShoppingCart /> Buy Now
                </button>
              </li>
              <li className="sellBg3">
                <h2>Dell XPS 2024</h2>
                <p>Engineered to run on ultra-fast work!</p>
                <button>
                  <LuShoppingCart /> Buy Now
                </button>
              </li>
              <li className="sellBg4">
                <h2>QLED Save up to 30%</h2>
                <p>Plus earn 2% back in Kalles rewards.</p>
                <button>
                  <LuShoppingCart /> Buy Now
                </button>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};
