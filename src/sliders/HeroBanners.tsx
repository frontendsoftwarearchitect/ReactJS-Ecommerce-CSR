// Import Swiper React components
import { Swiper, SwiperSlide, useSwiper } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

// import required modules
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";

/* 
export const SwiperNavButtons = () => {
  const swiper = useSwiper(); // This will now successfully find the Swiper context!

  return (
    <div className="swiper-nav-btns">
      <div onClick={() => swiper.slidePrev()}>Prev</div>
      <div onClick={() => swiper.slideNext()}>Next</div>
    </div>
  );
};
*/

export const SwiperslidePrev = () => {
  const swiper = useSwiper(); // This will now successfully find the Swiper context!

  return (
    <div className="swiper-nav-prev">
      <div className="navIcon" onClick={() => swiper.slidePrev()}>
        <BsArrowLeft />
      </div>
    </div>
  );
};

export const SwiperslideNext = () => {
  const swiper = useSwiper(); // This will now successfully find the Swiper context!

  return (
    <div className="swiper-nav-next">
      <div className="navIcon" onClick={() => swiper.slideNext()}>
        <BsArrowRight />
      </div>
    </div>
  );
};

export const HeroBanners = () => {
  return (
    <>
      <section className="heroBanner">
        <Swiper
          spaceBetween={30}
          effect={"fade"}
          loop={true}
          navigation={false}
          autoplay={{
            delay: 7000,
            disableOnInteraction: false,
          }}
          modules={[Autoplay, EffectFade, Navigation, Pagination]}
          className="mySwiper"
        >
          <SwiperSlide>
            <div className="bannerCaptions">
              <h2 className="animate__animated animate__fadeInDown">
                Caption Title
              </h2>
              <p className="animate__animated animate__zoomIn">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Tempora, quis explicabo nisi, illo accusantium rem numquam.
              </p>
              <button className="animate__animated animate__fadeInUp">
                Buy Now
              </button>
            </div>

            <img
              src="/src/assets/hero-banner/banner1.webp"
              alt="Shop Now Hero Sale"
              fetchPriority="high"
              loading="eager"
            />
          </SwiperSlide>
          <SwiperSlide>
            <div className="bannerCaptions">
              <h2 className="animate__animated animate__fadeInDown">
                Title Caption
              </h2>
              <p className="animate__animated animate__zoomIn">
                Tempora, quis explicabo nisi, illo accusantium rem numquam.
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              </p>
              <button className="animate__animated animate__fadeInUp">
                Buy Now
              </button>
            </div>
            <img
              src="/src/assets/hero-banner/banner2.webp"
              alt="Shop Now Hero Promotion"
              fetchPriority="low"
              loading="lazy"
            />
          </SwiperSlide>
          <SwiperSlide>
            <div className="bannerCaptions">
              <h2 className="animate__animated animate__fadeInDown">
                Caption Title
              </h2>
              <p className="animate__animated animate__zoomIn">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Tempora, quis explicabo nisi, illo accusantium rem numquam.
              </p>
              <button className="animate__animated animate__fadeInUp">
                Buy Now
              </button>
            </div>
            <img
              src="/src/assets/hero-banner/banner3.webp"
              alt="Shop Now Hero Deal"
              fetchPriority="low"
              loading="lazy"
            />
          </SwiperSlide>
          <SwiperSlide>
            <div className="bannerCaptions">
              <h2 className="animate__animated animate__fadeInDown">
                Title Caption
              </h2>
              <p className="animate__animated animate__zoomIn">
                Tempora, quis explicabo nisi, illo accusantium rem numquam.
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              </p>
              <button className="animate__animated animate__fadeInUp">
                Buy Now
              </button>
            </div>
            <img
              src="/src/assets/hero-banner/banner4.webp"
              alt="Shop Now Hero Offer"
              fetchPriority="low"
              loading="lazy"
            />
          </SwiperSlide>
          {/* <SwiperNavButtons /> */}
          <SwiperslidePrev />
          <SwiperslideNext />
        </Swiper>
      </section>
    </>
  );
};
