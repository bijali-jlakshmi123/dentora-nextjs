"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { testimonialsItems } from "@/data/data";
import {
  RiArrowLeftLine,
  RiArrowRightLine,
  RiStarFill,
} from "@remixicon/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";

export default function GoogleReviews() {
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  return (
    <div className="container relative overflow-hidden">
      {/* Title */}
      <div className="max-w-2xl space-y-2">
        <p className="subtitle">Google Reviews</p>
        <h2 className="title">What Our Patients Say</h2>
        <p className="mt-3 text-gray-600">
          Rated 5 stars by happy customers on Google
        </p>
      </div>

      {/* Slider */}
      <Swiper
        modules={[Autoplay, Navigation]}
        loop
        speed={6500}
        spaceBetween={24}
        slidesPerView={1.2}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        onBeforeInit={(swiper) => {
          // @ts-ignore
          swiper.params.navigation.prevEl = prevRef.current;
          // @ts-ignore
          swiper.params.navigation.nextEl = nextRef.current;
        }}
        breakpoints={{
          640: { slidesPerView: 1.5 },
          768: { slidesPerView: 2.2 },
          1024: { slidesPerView: 3 },
        }}
        className="mt-12 google-swiper"
      >
        {testimonialsItems.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="h-full rounded-lg border border-violet-200 bg-white px-5 py-4 shadow-sm">
              <div className="flex items-start gap-3">
                <div className="p-[2px] rounded-full bg-linear-to-br from-violet-500 to-purple-600">
                  <Image
                    src={item.img}
                    alt={item.author}
                    width={40}
                    height={40}
                    className="rounded-full bg-white"
                  />
                </div>

                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">
                    {item.author}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <RiStarFill
                          key={i}
                          className="text-[13px] text-yellow-400"
                        />
                      ))}
                    </div>
                    <span className="text-xs text-gray-400">• 2 weeks ago</span>
                  </div>
                </div>

                <span className="text-[11px] font-semibold text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                  Google
                </span>
              </div>

              <p className="mt-3 text-sm text-gray-700 line-clamp-4">
                {item.text}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Buttons */}
      <div
        suppressHydrationWarning
        className="flex items-center justify-center mt-11 gap-2.5"
      >
        <button
          suppressHydrationWarning
          ref={prevRef}
          type="button"
          className="size-10 bg-primary-600 text-white rounded-full flex items-center justify-center"
        >
          <RiArrowLeftLine />
        </button>

        <button
          suppressHydrationWarning
          ref={nextRef}
          type="button"
          className="size-10 bg-primary-600 text-white rounded-full flex items-center justify-center"
        >
          <RiArrowRightLine />
        </button>
      </div>
    </div>
  );
}
