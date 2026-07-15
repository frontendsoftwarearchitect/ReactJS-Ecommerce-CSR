// Import Swiper React components
import { Swiper, SwiperSlide, useSwiper } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

// import required modules
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";

import { ProductCard } from "./ProductCard";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";
import type { Product } from "../../types/product";

interface ProductsWrapperProps {
  title: string;
  data: Product[];
}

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

export const ProductsWrapper = ({ title, data }: ProductsWrapperProps) => {
  return (
    <>
      <section className="productsWrapper">
        <article className="cardTitleWrap">
          <div className="container">
            <div className="row justify-content-between align-items-center">
              <h2>{title}</h2>
            </div>
          </div>
        </article>
        <article className="productCardWrap">
          <div className="container">
            <div className="row align-items-center">
              <Swiper
                slidesPerView={4}
                spaceBetween={20}
                loop={true}
                navigation={false}
                autoplay={{
                  delay: 5000,
                  disableOnInteraction: false,
                }}
                modules={[Autoplay, EffectFade, Navigation, Pagination]}
                className="mySwiper"
              >
                {data.map((item) => (
                  <SwiperSlide key={item.id}>
                    <ProductCard item={item} />
                  </SwiperSlide>
                ))}

                {/* <SwiperslidePrev />
                <SwiperslideNext /> */}
              </Swiper>
            </div>
          </div>
        </article>
      </section>
    </>
  );
};
