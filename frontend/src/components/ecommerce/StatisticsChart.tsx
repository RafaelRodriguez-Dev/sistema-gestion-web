import  React from "react";
import { Swiper, SwiperSlide}  from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function StatisticsChart() {
  const swiperOptions = {
    modules: [Navigation],
    // Configuramos los selectores que la función "getEl" (línea 40) buscará
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
      disabledClass: "opacity-30 cursor-not-allowed pointer-events-none", // Línea 63: disabledClass
      lockClass: "hidden", // Línea 65: lockClass
      hiddenClass: "invisible", // Línea 27: hiddenClass
    },
    // Configuración de visualización (ajustada para tarjetas de ~336px como en tu código)
    slidesPerView: "auto",
    spaceBetween: 20,
    grabCursor: true,
  };
  
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03] sm:p-4">
      <div className="flex justify-between mb-3">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Los Más Vendidos
        </h3>

        <div className="stocks-slider-outer relative flex items-center gap-1.5">
          <div className="swiper-button-prev swiper-button-disabled">
            <svg className="stroke-current" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10.1667 4L6 8.16667L10.1667 12.3333" stroke="" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
          </div>

          <div className="swiper-button-next">
            <svg className="stroke-current" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5.83333 12.6667L10 8.50002L5.83333 4.33335" stroke="" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
          </div>
        </div>
      </div>

      <Swiper 
        modules={[Navigation]}
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
          disabledClass: "swiper-button-disabled"
        }}
        slidesPerView={"auto"}
        spaceBetween={20}
        className="stocksSlider"
      >
        {/* <!-- Stocks Item --> */}
        <SwiperSlide className="swiper-slide" style={{ width: "336.087px", marginRight: "20px" }}>
          <div className="rounded-2xl bg-gray-100 p-5 dark:bg-white/[0.03]">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-200 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10">
                  <img src="src/images/brand/brand-09.svg" alt="brand" />
                </div>

                <div>
                  <h3 className="text-base font-semibold text-gray-800 dark:text-white/90">
                    Copa 1.40
                  </h3>
                  <span className="block text-gray-500 text-theme-xs dark:text-gray-400">
                    Marquesa, Azul
                  </span>
                </div>
              </div>

              <div>
                <div>
                  <h4 className="mb-1 font-medium text-right text-gray-700 text-theme-sm dark:text-gray-400">
                    $192.532
                  </h4>
                </div>

                <span className="flex items-center justify-end gap-1 font-medium text-theme-xs text-success-600 dark:text-success-500">
                  <svg className="fill-current" width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M5.56462 1.62394C5.70193 1.47073 5.90135 1.37433 6.12329 1.37433C6.1236 1.37433 6.12391 1.37433 6.12422 1.37433C6.31631 1.37416 6.50845 1.44732 6.65505 1.59381L9.65514 4.59181C9.94814 4.8846 9.94831 5.35947 9.65552 5.65247C9.36273 5.94546 8.88785 5.94563 8.59486 5.65284L6.87329 3.93248L6.87329 10.125C6.87329 10.5392 6.53751 10.875 6.12329 10.875C5.70908 10.875 5.37329 10.5392 5.37329 10.125L5.37329 3.93579L3.65516 5.65282C3.36218 5.94562 2.8873 5.94547 2.5945 5.65249C2.3017 5.3595 2.30185 4.88463 2.59484 4.59183L5.56462 1.62394Z" fill=""></path>
                  </svg>

                  4
                </span>
              </div>
            </div>

            {/* <div className="flex items-center gap-3">
              <button className="flex w-full items-center justify-center rounded-lg border border-gray-300 bg-white p-3 text-theme-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03]">
                Short Stock
              </button>

              <button className="flex items-center justify-center w-full p-3 font-medium text-white rounded-lg bg-brand-500 text-theme-sm shadow-theme-xs hover:bg-brand-600">
                Buy Stock
              </button>
            </div> */}
          </div>
        </SwiperSlide>

        {/* <!-- Stocks Item --> */}
        <SwiperSlide className="swiper-slide" style={{ width: "336.087px", marginRight: "20px" }}>
          <div className="rounded-2xl bg-gray-100 p-5 dark:bg-white/[0.03]">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-200 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10">
                  <img src="src/images/brand/brand-07.svg" alt="brand" />
                </div>

                <div>
                  <h3 className="text-base font-semibold text-gray-800 dark:text-white/90">
                    AAPL
                  </h3>
                  <span className="block text-gray-500 text-theme-xs dark:text-gray-400">
                    Apple, Inc
                  </span>
                </div>
              </div>

              <div>
                <div>
                  <h4 className="mb-1 font-medium text-right text-gray-700 text-theme-sm dark:text-gray-400">
                    $192.53
                  </h4>
                </div>

                <span className="flex items-center justify-end gap-1 font-medium text-theme-xs text-success-600 dark:text-success-500">
                  <svg className="fill-current" width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M5.56462 1.62394C5.70193 1.47073 5.90135 1.37433 6.12329 1.37433C6.1236 1.37433 6.12391 1.37433 6.12422 1.37433C6.31631 1.37416 6.50845 1.44732 6.65505 1.59381L9.65514 4.59181C9.94814 4.8846 9.94831 5.35947 9.65552 5.65247C9.36273 5.94546 8.88785 5.94563 8.59486 5.65284L6.87329 3.93248L6.87329 10.125C6.87329 10.5392 6.53751 10.875 6.12329 10.875C5.70908 10.875 5.37329 10.5392 5.37329 10.125L5.37329 3.93579L3.65516 5.65282C3.36218 5.94562 2.8873 5.94547 2.5945 5.65249C2.3017 5.3595 2.30185 4.88463 2.59484 4.59183L5.56462 1.62394Z" fill=""></path>
                  </svg>

                  3.59%
                </span>
              </div>
            </div>

            {/* <div className="flex items-center gap-3">
              <button className="flex w-full items-center justify-center rounded-lg border border-gray-300 bg-white p-3 text-theme-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03]">
                Short Stock
              </button>

              <button className="flex items-center justify-center w-full p-3 font-medium text-white rounded-lg bg-brand-500 text-theme-sm shadow-theme-xs hover:bg-brand-600">
                Buy Stock
              </button>
            </div> */}
          </div>
        </SwiperSlide>

        {/* <!-- Stocks Item --> */}
        <SwiperSlide className="swiper-slide" style={{ width: "336.087px", marginRight: "20px" }}>
          <div className="rounded-2xl bg-gray-100 p-5 dark:bg-white/[0.03]">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-200 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10">
                  <img src="src/images/brand/brand-11.svg" alt="brand" />
                </div>

                <div>
                  <h3 className="text-base font-semibold text-gray-800 dark:text-white/90">
                    SPOT
                  </h3>
                  <span className="block text-gray-500 text-theme-xs dark:text-gray-400">
                    Spotify, Inc
                  </span>
                </div>
              </div>

              <div>
                <div>
                  <h4 className="mb-1 font-medium text-right text-gray-700 text-theme-sm dark:text-gray-400">
                    $192.53
                  </h4>
                </div>

                <span className="flex items-center justify-end gap-1 font-medium text-theme-xs text-success-600 dark:text-success-500">
                  <svg className="fill-current" width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M5.56462 1.62394C5.70193 1.47073 5.90135 1.37433 6.12329 1.37433C6.1236 1.37433 6.12391 1.37433 6.12422 1.37433C6.31631 1.37416 6.50845 1.44732 6.65505 1.59381L9.65514 4.59181C9.94814 4.8846 9.94831 5.35947 9.65552 5.65247C9.36273 5.94546 8.88785 5.94563 8.59486 5.65284L6.87329 3.93248L6.87329 10.125C6.87329 10.5392 6.53751 10.875 6.12329 10.875C5.70908 10.875 5.37329 10.5392 5.37329 10.125L5.37329 3.93579L3.65516 5.65282C3.36218 5.94562 2.8873 5.94547 2.5945 5.65249C2.3017 5.3595 2.30185 4.88463 2.59484 4.59183L5.56462 1.62394Z" fill=""></path>
                  </svg>

                  1.01%
                </span>
              </div>
            </div>

            {/* <div className="flex items-center gap-3">
              <button className="flex w-full items-center justify-center rounded-lg border border-gray-300 bg-white p-3 text-theme-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03]">
                Short Stock
              </button>

              <button className="flex items-center justify-center w-full p-3 font-medium text-white rounded-lg bg-brand-500 text-theme-sm shadow-theme-xs hover:bg-brand-600">
                Buy Stock
              </button>
            </div> */}
          </div>
        </SwiperSlide>

        {/* <!-- Stocks Item --> */}
        <SwiperSlide className="swiper-slide" style={{ width: "336.087px", marginRight: "20px" }}>
          <div className="rounded-2xl bg-gray-100 p-5 dark:bg-white/[0.03]">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-200 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10">
                  <img src="src/images/brand/brand-08.svg" alt="brand" />
                </div>

                <div>
                  <h3 className="text-base font-semibold text-gray-800 dark:text-white/90">
                    PYPL
                  </h3>
                  <span className="block text-gray-500 text-theme-xs dark:text-gray-400">
                    Paypal, Inc
                  </span>
                </div>
              </div>

              <div>
                <div>
                  <h4 className="mb-1 font-medium text-right text-gray-700 text-theme-sm dark:text-gray-400">
                    $192.53
                  </h4>
                </div>

                <span className="flex items-center justify-end gap-1 font-medium text-theme-xs text-success-600 dark:text-success-500">
                  <svg className="fill-current" width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M5.56462 1.62394C5.70193 1.47073 5.90135 1.37433 6.12329 1.37433C6.1236 1.37433 6.12391 1.37433 6.12422 1.37433C6.31631 1.37416 6.50845 1.44732 6.65505 1.59381L9.65514 4.59181C9.94814 4.8846 9.94831 5.35947 9.65552 5.65247C9.36273 5.94546 8.88785 5.94563 8.59486 5.65284L6.87329 3.93248L6.87329 10.125C6.87329 10.5392 6.53751 10.875 6.12329 10.875C5.70908 10.875 5.37329 10.5392 5.37329 10.125L5.37329 3.93579L3.65516 5.65282C3.36218 5.94562 2.8873 5.94547 2.5945 5.65249C2.3017 5.3595 2.30185 4.88463 2.59484 4.59183L5.56462 1.62394Z" fill=""></path>
                  </svg>

                  1.01%
                </span>
              </div>
            </div>

            {/* <div className="flex items-center gap-3">
              <button className="flex w-full items-center justify-center rounded-lg border border-gray-300 bg-white p-3 text-theme-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03]">
                Short Stock
              </button>

              <button className="flex items-center justify-center w-full p-3 font-medium text-white rounded-lg bg-brand-500 text-theme-sm shadow-theme-xs hover:bg-brand-600">
                Buy Stock
              </button>
            </div> */}
          </div>
        </SwiperSlide>

        {/* <!-- Stocks Item --> */}
        <SwiperSlide className="swiper-slide" style={{ width: "336.087px", marginRight: "20px" }}>
          <div className="rounded-2xl bg-gray-100 p-5 dark:bg-white/[0.03]">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-200 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10">
                  <img src="src/images/brand/brand-10.svg" alt="brand" />
                </div>

                <div>
                  <h3 className="text-base font-semibold text-gray-800 dark:text-white/90">
                    AMZN
                  </h3>
                  <span className="block text-gray-500 text-theme-xs dark:text-gray-400">
                    Amazone, Inc
                  </span>
                </div>
              </div>

              <div>
                <div>
                  <h4 className="mb-1 font-medium text-right text-gray-700 text-theme-sm dark:text-gray-400">
                    $192.53
                  </h4>
                </div>

                <span className="flex items-center justify-end gap-1 font-medium text-theme-xs text-success-600 dark:text-success-500">
                  <svg className="fill-current" width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M5.56462 1.62394C5.70193 1.47073 5.90135 1.37433 6.12329 1.37433C6.1236 1.37433 6.12391 1.37433 6.12422 1.37433C6.31631 1.37416 6.50845 1.44732 6.65505 1.59381L9.65514 4.59181C9.94814 4.8846 9.94831 5.35947 9.65552 5.65247C9.36273 5.94546 8.88785 5.94563 8.59486 5.65284L6.87329 3.93248L6.87329 10.125C6.87329 10.5392 6.53751 10.875 6.12329 10.875C5.70908 10.875 5.37329 10.5392 5.37329 10.125L5.37329 3.93579L3.65516 5.65282C3.36218 5.94562 2.8873 5.94547 2.5945 5.65249C2.3017 5.3595 2.30185 4.88463 2.59484 4.59183L5.56462 1.62394Z" fill=""></path>
                  </svg>

                  1.01%
                </span>
              </div>
            </div>

            {/* <div className="flex items-center gap-3">
              <button className="flex w-full items-center justify-center rounded-lg border border-gray-300 bg-white p-3 text-theme-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03]">
                Short Stock
              </button>

              <button className="flex items-center justify-center w-full p-3 font-medium text-white rounded-lg bg-brand-500 text-theme-sm shadow-theme-xs hover:bg-brand-600">
                Buy Stock
              </button>
            </div> */}
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
