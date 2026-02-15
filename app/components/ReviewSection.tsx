"use client";

import { useEffect, useRef, useState } from "react";

// Install swiper: npm install swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const reviews = [
  {
    id: 1,
    name: "Rajesh Kumar",
    location: "Chennai, Tamil Nadu",
    rating: 5,
    review:
      "Got my HSRP plates within 24 hours! The quality is outstanding — thick aluminium, sharp embossing, and the hologram is crystal clear. Delivery was faster than expected. Highly recommend to anyone in Tamil Nadu!",
    vehicle: "Honda Activa 6G",
    date: "Feb 10, 2026",
    avatar: "RK",
    color: "#F59E0B",
  },
  {
    id: 2,
    name: "Priya Sundaram",
    location: "Coimbatore, Tamil Nadu",
    rating: 5,
    review:
      "Ordered two plates for my car — front and rear both look absolutely premium. The IND hologram sticker is perfectly affixed and the tamper-proof screws are very sturdy. Great service and prompt delivery!",
    vehicle: "Maruti Swift Dzire",
    date: "Feb 5, 2026",
    avatar: "PS",
    color: "#10B981",
  },
  {
    id: 3,
    name: "Arun Selvam",
    location: "Madurai, Tamil Nadu",
    rating: 5,
    review:
      "Very professional service! The plates are exactly as advertised — genuine HSRP compliant with laser-etched numbers. I was skeptical about online ordering but they delivered perfectly. The price is also very reasonable.",
    vehicle: "Royal Enfield Bullet 350",
    date: "Jan 28, 2026",
    avatar: "AS",
    color: "#6366F1",
  },
  {
    id: 4,
    name: "Meena Krishnamurthy",
    location: "Salem, Tamil Nadu",
    rating: 5,
    review:
      "Excellent product and super fast shipping! Booked in the morning and received by next day afternoon. The green EV plate for my electric scooter looks fantastic and meets all government norms. 100% satisfied!",
    vehicle: "Ola Electric S1 Pro",
    date: "Jan 20, 2026",
    avatar: "MK",
    color: "#EC4899",
  },
  {
    id: 5,
    name: "Suresh Babu",
    location: "Tirupur, Tamil Nadu",
    rating: 4,
    review:
      "The number plate quality is top-notch. Aluminium feel is solid and the engraving is perfectly done. Customer support was helpful when I had a query about sizing. Would definitely order again and recommend to friends!",
    vehicle: "TVS Apache RTR 160",
    date: "Jan 15, 2026",
    avatar: "SB",
    color: "#F97316",
  },
  {
    id: 6,
    name: "Lakshmi Narayan",
    location: "Trichy, Tamil Nadu",
    rating: 5,
    review:
      "Ordered for my tempo — the 500×120mm plate fits perfectly. Very sturdy build and the chromium hologram makes it look very official and premium. Delivered on time with proper packaging. Great business!",
    vehicle: "TATA Ace Gold",
    date: "Jan 8, 2026",
    avatar: "LN",
    color: "#14B8A6",
  },
];

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex gap-0.5">
    {[1, 2, 3, 4, 5].map((star) => (
      <svg
        key={star}
        className={`w-5 h-5 ${star <= rating ? "text-amber-400" : "text-gray-300"}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

const QuoteIcon = () => (
  <svg
    className="w-8 h-8 text-amber-400 opacity-60"
    fill="currentColor"
    viewBox="0 0 32 32"
  >
    <path d="M10 8C6.686 8 4 10.686 4 14v10h10V14H7.5c0-1.38 1.12-2.5 2.5-2.5V8zm14 0c-3.314 0-6 2.686-6 6v10h10V14h-6.5c0-1.38 1.12-2.5 2.5-2.5V8z" />
  </svg>
);

export default function ReviewSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);

  const totalReviews = 247;
  const avgRating = 4.9;

  return (
    <>
      <style>{`
        .swiper-pagination-bullet {
          background: #D1D5DB !important;
          width: 8px !important;
          height: 8px !important;
          opacity: 1 !important;
          transition: all 0.3s ease !important;
        }
        .swiper-pagination-bullet-active {
          background: #F59E0B !important;
          width: 28px !important;
          border-radius: 4px !important;
        }
        .swiper-button-next,
        .swiper-button-prev {
          display: none !important;
        }
        .review-card-shadow {
          box-shadow: 0 4px 24px 0 rgba(0,0,0,0.07), 0 1.5px 6px 0 rgba(0,0,0,0.04);
        }
        .review-card-shadow:hover {
          box-shadow: 0 8px 40px 0 rgba(245,158,11,0.13), 0 2px 8px 0 rgba(0,0,0,0.07);
          transform: translateY(-4px);
        }
        .review-swiper .swiper-slide {
          height: auto !important;
        }
        .badge-shine {
          position: relative;
          overflow: hidden;
        }
        .badge-shine::after {
          content: '';
          position: absolute;
          top: -50%;
          left: -75%;
          width: 50%;
          height: 200%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent);
          transform: skewX(-20deg);
          animation: shine 3s infinite;
        }
        @keyframes shine {
          0% { left: -75%; }
          60%, 100% { left: 125%; }
        }
        .stat-counter {
          background: linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%);
          border: 1.5px solid #FDE68A;
        }
      `}</style>

      <section className="relative bg-gray-50 py-20 overflow-hidden" id="testimonials">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-72 h-72 rounded-full bg-amber-100 opacity-40 -translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-amber-50 opacity-60 translate-x-1/3 translate-y-1/3 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 w-full h-full -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle, #F59E0B 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          {/* Section Header */}
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 badge-shine">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              Verified Customer Reviews
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
              What Our{" "}
              <span className="text-amber-500 relative">
                Customers Say
                <svg className="absolute -bottom-1 left-0 w-full" height="6" viewBox="0 0 200 6" fill="none">
                  <path d="M0 3 Q50 0 100 3 Q150 6 200 3" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                </svg>
              </span>
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto leading-relaxed">
              Trusted by thousands of vehicle owners across Tamil Nadu for premium HSRP number plates.
            </p>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mb-14">
            <div className="stat-counter rounded-2xl p-5 text-center">
              <div className="text-3xl font-black text-gray-900">{avgRating}</div>
              <div className="flex justify-center mt-1 mb-1">
                <StarRating rating={5} />
              </div>
              <div className="text-xs text-gray-500 font-medium">Avg Rating</div>
            </div>
            <div className="stat-counter rounded-2xl p-5 text-center">
              <div className="text-3xl font-black text-gray-900">{totalReviews}+</div>
              <div className="flex justify-center mt-1 mb-1">
                <div className="flex -space-x-2">
                  {["RK", "PS", "AS"].map((a, i) => (
                    <div key={i} className="w-6 h-6 rounded-full bg-amber-400 border-2 border-white flex items-center justify-center text-white text-[8px] font-bold">
                      {a[0]}
                    </div>
                  ))}
                </div>
              </div>
              <div className="text-xs text-gray-500 font-medium">Reviews</div>
            </div>
            <div className="stat-counter rounded-2xl p-5 text-center">
              <div className="text-3xl font-black text-gray-900">98%</div>
              <div className="flex justify-center mt-1 mb-1">
                <svg className="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="text-xs text-gray-500 font-medium">Satisfied</div>
            </div>
          </div>

          {/* Swiper Slider */}
          <div className="relative review-swiper">
            <Swiper
              modules={[Autoplay, Pagination, Navigation]}
              spaceBetween={24}
              slidesPerView={1}
              centeredSlides={false}
              autoplay={{
                delay: 3500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              pagination={{
                clickable: true,
                el: ".custom-pagination",
              }}
              onSwiper={(swiper) => { swiperRef.current = swiper; }}
              onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
              breakpoints={{
                640: { slidesPerView: 2, spaceBetween: 20 },
                1024: { slidesPerView: 3, spaceBetween: 24 },
              }}
              className="!pb-14"
            >
              {reviews.map((review) => (
                <SwiperSlide key={review.id} className="h-auto">
                  <div className="bg-white rounded-2xl p-6 h-full flex flex-col transition-all duration-300 review-card-shadow border border-gray-100 cursor-pointer group">

                    {/* Top Row */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        {/* Avatar */}
                        <div
                          className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
                          style={{ background: `linear-gradient(135deg, ${review.color}, ${review.color}99)` }}
                        >
                          {review.avatar}
                        </div>
                        <div>
                          <div className="font-bold text-gray-900 text-sm leading-tight">{review.name}</div>
                          <div className="flex items-center gap-1 text-gray-400 text-xs mt-0.5">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                            </svg>
                            {review.location}
                          </div>
                        </div>
                      </div>
                      <div className="opacity-60 group-hover:opacity-100 transition-opacity">
                        <QuoteIcon />
                      </div>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-3">
                      <StarRating rating={review.rating} />
                      <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                        {review.rating}.0
                      </span>
                    </div>

                    {/* Review Text */}
                    <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-4">
                      "{review.review}"
                    </p>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                        </svg>
                        <span className="text-xs text-gray-500 font-medium">Verified Purchase</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div
                          className="text-xs font-semibold px-2 py-0.5 rounded-full text-white"
                          style={{ background: review.color }}
                        >
                          {review.vehicle.split(" ")[0]}
                        </div>
                        <span className="text-xs text-gray-400">{review.date}</span>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Custom Pagination + Navigation */}
            <div className="flex items-center justify-center gap-6 mt-2">
              {/* Prev Button */}
              <button
                onClick={() => swiperRef.current?.slidePrev()}
                className="w-10 h-10 rounded-full border-2 border-amber-400 text-amber-500 flex items-center justify-center hover:bg-amber-400 hover:text-white transition-all duration-200 shrink-0"
                aria-label="Previous"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              {/* Pagination Dots */}
              <div className="custom-pagination flex items-center gap-2" />

              {/* Next Button */}
              <button
                onClick={() => swiperRef.current?.slideNext()}
                className="w-10 h-10 rounded-full border-2 border-amber-400 text-amber-500 flex items-center justify-center hover:bg-amber-400 hover:text-white transition-all duration-200 shrink-0"
                aria-label="Next"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Bottom CTA Banner */}
          <div className="mt-14 rounded-2xl bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 p-8 flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
            <div className="absolute inset-0 opacity-5"
              style={{
                backgroundImage: `repeating-linear-gradient(45deg, #F59E0B 0px, #F59E0B 1px, transparent 1px, transparent 12px)`,
              }}
            />
            <div className="text-center sm:text-left relative z-10">
              <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                <StarRating rating={5} />
                <span className="text-amber-400 text-sm font-bold">{avgRating}/5</span>
              </div>
              <div className="text-white text-xl font-bold mb-1">
                Join {totalReviews}+ Happy Customers
              </div>
              <p className="text-gray-400 text-sm">
                Premium HSRP plates delivered to your doorstep in 24 hours.
              </p>
            </div>
            <a
              href="tel:+919443447469"
              className="relative z-10 inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-gray-900 font-bold px-7 py-3.5 rounded-xl transition-all duration-200 hover:scale-105 shrink-0 text-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Book Your Plate Now
            </a>
          </div>

        </div>
      </section>
    </>
  );
}