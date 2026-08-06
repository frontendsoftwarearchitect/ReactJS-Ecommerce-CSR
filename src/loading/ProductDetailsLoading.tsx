export const ProductDetailsLoading = () => {
  return (
    <>
      <section className="productDetailsWrap">
        <div className="container">
          <div className="row">
            <div className="col-lg-5 col-md-12">
              <div className="largeImage skeleton"></div>
            </div>
            <div className="col-lg-7 col-md-12">
              <div>
                <div className="skeleton skeBig skemargin"></div>
                <div className="skeleton skeBig"></div>
                <div className="skeleton skeBig"></div>
                <div className="skeleton skeBig"></div>
                <div className="skeleton skeSmall"></div>

                <div className="reletedInfo">
                  <div className="infoBox skeleton skecircle"></div>
                  <div className="infoBox skeleton skecircle"></div>
                  <div className="infoBox skeleton skecircle"></div>
                </div>
                <ul className="skeletonListBox">
                  <li>
                    <span className="heading skeleton skeBig"></span>
                    <span className="info skeleton skeBig"></span>
                  </li>
                  <li>
                    <span className="heading skeleton skeBig"></span>
                    <span className="info skeleton skeBig"></span>
                  </li>
                  <li>
                    <span className="heading skeleton skeBig"></span>
                    <span className="info skeleton skeBig"></span>
                  </li>
                  <li>
                    <span className="heading skeleton skeBig"></span>
                    <span className="info skeleton skeBig"></span>
                  </li>
                  <li>
                    <span className="heading skeleton skeBig"></span>
                    <span className="info skeleton skeBig"></span>
                  </li>
                </ul>

                <div className="skedetailsAction">
                  <div className="buyNowButton skeleton skebtn"></div>
                  <div className="addCartButton skeleton skebtn"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
