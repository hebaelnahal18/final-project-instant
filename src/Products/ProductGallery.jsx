
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import '../Styles/ProductGallery.css'

function ProductGallery({ images, title }) {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  return (
    <div className="product-gallery container-fluid p-0">

      {/* Main Image */}
      <Swiper
        modules={[Navigation, Thumbs]}
        navigation
        thumbs={{
          swiper:
            thumbsSwiper && !thumbsSwiper.destroyed
              ? thumbsSwiper
              : null,
        }}
        spaceBetween={10}
        className="border rounded-3 mb-3 bg-white"
      >
        {images.map((image, index) => (
          <SwiperSlide key={index}>
            <div className="d-flex align-items-center justify-content-center p-3">
              <img
                src={image}
                alt={`${title} ${index + 1}`}
                className="img-fluid"
                style={{
                  height: "400px",
                  width: "100%",
                  objectFit: "contain",
                }}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Thumbnails */}
      <Swiper
        modules={[Thumbs]}
        onSwiper={setThumbsSwiper}
        slidesPerView={4}
        spaceBetween={10}
        watchSlidesProgress
      >
        {images.map((image, index) => (
          <SwiperSlide key={index}>
            <div className="border rounded-3 p-2 bg-white">
              <img
                src={image}
                alt={`${title} thumbnail ${index + 1}`}
                className="img-fluid"
                style={{
                  height: "85px",
                  width: "100%",
                  objectFit: "contain",
                  cursor: "pointer",
                }}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

    </div>
  );
}

export default ProductGallery;
