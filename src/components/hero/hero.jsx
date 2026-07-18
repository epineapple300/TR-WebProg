import "./hero.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc",
    title: "PRECIOUS MOMENT",
    text: "RASA DALAM KISAH YANG DIABADIKAN",
  },
  {
    image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486",
    title: "YOUR LOVE STORY",
    text: "MOMEN BERHARGA TAK TERULANG",
  },
  {
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    title: "TIMELESS PORTRAIT",
    text: "ABADIKAN MOMEN TERINDAH ANDA",
  },
  {
    image: "https://images.unsplash.com/photo-1612712918772-20c7307cb4f6?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "LITTLE MOMENT",
    text: "NEVER MISS IT",
  },
];

function Hero() {
  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 7000 }}
      loop={true}
    >
      {slides.map((slide, index) => (
        <SwiperSlide key={index}>
          <section
            className="hero"
            style={{
              backgroundImage: `url(${slide.image})`,
            }}
          >
            <div className="hero-overlay"></div>

            <div className="hero-content" id= "Hero">
              <h1>{slide.title}</h1>
              <p>{slide.text}</p>
            </div>
          </section>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default Hero;