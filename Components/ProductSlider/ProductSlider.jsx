"use client";

import { useContext } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import ProductCard from "../ProductCard/ProductCard";
import { AppContext } from "@/app/context/AppContext";

const ProductSlider = ({ tag_category, related_type }) => {
  const context = useContext(AppContext);
  const productsList = context?.productsList || []; // safe fallback

  const filteredProducts = productsList.filter(
    (product) => product.type === related_type || product.tag === tag_category
  );

  return (
    <Swiper
      modules={[Navigation, Autoplay]}
      spaceBetween={20}
      slidesPerView={1.2}
      loop={true}
      pagination={{ clickable: true }}
      autoplay={{ delay: 4000, disableOnInteraction: false }}
      breakpoints={{
        500: { slidesPerView: 1, spaceBetween: 10 },
        640: { slidesPerView: 1, spaceBetween: 20 },
        768: { slidesPerView: 3, spaceBetween: 20 },
        1024: { slidesPerView: 4, spaceBetween: 20 },
      }}
      className="w-full py-4"
    >
      {filteredProducts.map((product) => (
        <SwiperSlide
          key={product.id || product._id}
          className="grid place-items-center height-full"
        >
          <ProductCard {...product} className="h-full" />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default ProductSlider;
