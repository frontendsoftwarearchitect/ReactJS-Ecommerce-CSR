import { BestSelling } from "../components/common/BestSelling";
import { CustomerInformation } from "../components/common/CustomerInformation";
import { CategoriesSliders } from "../components/products/CategoriesSliders";
import { HeroBanners } from "../sliders/HeroBanners";

export const HomePage = () => {
  return (
    <>
      <HeroBanners />
      <CustomerInformation />
      <BestSelling />
      <CategoriesSliders />
    </>
  );
};
