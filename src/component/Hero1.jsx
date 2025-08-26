// ImageSlider.js
import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../App.css";
import Faq from "./Faq";

const features = [
  {
    id: 1,
    title: " गुणवत्तापूर्ण उत्पाद",
    description: "Only the best inverters and batteries, built to last.",
    bgColor: "bg-indigo-50",
    hoverBgColor: "group-hover:bg-indigo-600",
    strokeColor: "stroke-indigo-600",
    hoverStrokeColor: "group-hover:stroke-white",
    icon: (
      <svg
        className="stroke-indigo-600 transition-all duration-500 group-hover:stroke-white"
        width="30"
        height="30"
        viewBox="0 0 30 30"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M10 27.5L15 25M15 25V21.25M15 25L20 27.5M8.75 14.375L12.5998 11.0064C13.1943 10.4862 14.1163 10.6411 14.5083 11.327L15.4917 13.048C15.8837 13.7339 16.8057 13.8888 17.4002 13.3686L21.25 10M2.5 2.5H27.5M26.25 2.5V13.25C26.25 17.0212 26.25 18.9069 25.0784 20.0784C23.9069 21.25 22.0212 21.25 18.25 21.25H11.75C7.97876 21.25 6.09315 21.25 4.92157 20.0784C3.75 18.9069 3.75 17.0212 3.75 13.25V2.5"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 2,
    title: "विशेषज्ञ मार्गदर्शन",
    description: "We help you choose the right solution based on your needs.",
    bgColor: "bg-pink-50",
    hoverBgColor: "group-hover:bg-pink-600",
    strokeColor: "stroke-pink-600",
    hoverStrokeColor: "group-hover:stroke-white",
    icon: (
      <svg
        className="stroke-pink-600 transition-all duration-500 group-hover:stroke-white"
        width="30"
        height="30"
        viewBox="0 0 30 30"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M2.5 7.5C2.5 4.73858 4.73858 2.5 7.5 2.5C10.2614 2.5 12.5 4.73858 12.5 7.5C12.5 10.2614 10.2614 12.5 7.5 12.5C4.73858 12.5 2.5 10.2614 2.5 7.5Z"
          strokeWidth="2"
        />
        <path
          d="M2.5 22.5C2.5 20.143 2.5 18.9645 3.23223 18.2322C3.96447 17.5 5.14298 17.5 7.5 17.5C9.85702 17.5 11.0355 17.5 11.7678 18.2322C12.5 18.9645 12.5 20.143 12.5 22.5C12.5 24.857 12.5 26.0355 11.7678 26.7678C11.0355 27.5 9.85702 27.5 7.5 27.5C5.14298 27.5 3.96447 27.5 3.23223 26.7678C2.5 26.0355 2.5 24.857 2.5 22.5Z"
          strokeWidth="2"
        />
        <path
          d="M17.5 7.5C17.5 5.14298 17.5 3.96447 18.2322 3.23223C18.9645 2.5 20.143 2.5 22.5 2.5C24.857 2.5 26.0355 2.5 26.7678 3.23223C27.5 3.96447 27.5 5.14298 27.5 7.5C27.5 9.85702 27.5 11.0355 26.7678 11.7678C26.0355 12.5 24.857 12.5 22.5 12.5C20.143 12.5 18.9645 12.5 18.2322 11.7678C17.5 11.0355 17.5 9.85702 17.5 7.5Z"
          strokeWidth="2"
        />
        <path
          d="M17.5 22.5C17.5 19.7386 19.7386 17.5 22.5 17.5C25.2614 17.5 27.5 19.7386 27.5 22.5C27.5 25.2614 25.2614 27.5 22.5 27.5C19.7386 27.5 17.5 25.2614 17.5 22.5Z"
          strokeWidth="2"
        />
      </svg>
    ),
  },
  {
    id: 3,
    title: "किफायती मूल्य",
    description: "Competitive rates without compromising on quality.",
    bgColor: "bg-teal-50",
    hoverBgColor: "group-hover:bg-teal-600",
    strokeColor: "stroke-teal-600",
    hoverStrokeColor: "group-hover:stroke-white",
    icon: (
      <svg
        className="stroke-teal-600 transition-all duration-500 group-hover:stroke-white"
        width="30"
        height="30"
        viewBox="0 0 30 30"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M3.75 26.25H26.25M6.25 22.875C4.86929 22.875 3.75 21.8676 3.75 20.625V12.75C3.75 11.5074 4.86929 10.5 6.25 10.5C7.63071 10.5 8.75 11.5074 8.75 12.75V20.625C8.75 21.8676 7.63071 22.875 6.25 22.875ZM15 22.875C13.6193 22.875 12.5 21.8676 12.5 20.625V9.375C12.5 8.13236 13.6193 7.125 15 7.125C16.3807 7.125 17.5 8.13236 17.5 9.375V20.625C17.5 21.8676 16.3807 22.875 15 22.875ZM23.75 22.875C22.3693 22.875 21.25 21.8676 21.25 20.625V6C21.25 4.75736 22.3693 3.75 23.75 3.75C25.1307 3.75 26.25 4.75736 26.25 6V20.625C26.25 21.8676 25.1307 22.875 23.75 22.875Z"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 4,
    title: "बिक्री के बाद सहायता",
    description:
      "Installation, service, and maintenance – we’ve got you covered.",
    bgColor: "bg-orange-50",
    hoverBgColor: "group-hover:bg-orange-600",
    strokeColor: "stroke-orange-600",
    hoverStrokeColor: "group-hover:stroke-white",
    icon: (
      <svg
        className="stroke-orange-600 transition-all duration-500 group-hover:stroke-white"
        width="30"
        height="30"
        viewBox="0 0 30 30"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M15.4167 12.0833V21.25M5.41667 21.25V20.8333C5.41667 19.262 5.41667 18.4763 5.90482 17.9882C6.39298 17.5 7.17865 17.5 8.75 17.5H22.0833C23.6547 17.5 24.4404 17.5 24.9285 17.9882C25.4167 18.4763 25.4167 19.262 25.4167 20.8333V21.25M15.4167 9.16667C13.8453 9.16667 13.0596 9.16667 12.5715 8.67851C12.0833 8.19036 12.0833 7.40468 12.0833 5.83333C12.0833 4.26198 12.0833 3.47631 12.5715 2.98816C13.0596 2.5 13.8453 2.5 15.4167 2.5C16.988 2.5 17.7737 2.5 18.2618 2.98816C18.75 3.47631 18.75 4.26198 18.75 5.83333C18.75 7.40468 18.75 8.19036 18.2618 8.67851C17.7737 9.16667 16.988 9.16667 15.4167 9.16667ZM7.08333 25.8333C7.08333 26.7538 6.33714 27.5 5.41667 27.5C4.49619 27.5 3.75 26.7538 3.75 25.8333C3.75 24.9129 4.49619 24.1667 5.41667 24.1667C6.33714 24.1667 7.08333 24.9129 7.08333 25.8333ZM17.0833 25.8333C17.0833 26.7538 16.3371 27.5 15.4167 27.5C14.4962 27.5 13.75 26.7538 13.75 25.8333C13.75 24.9129 14.4962 24.1667 15.4167 24.1667C16.3371 24.1667 17.0833 24.9129 17.0833 25.8333ZM27.0833 25.8333C27.0833 26.7538 26.3371 27.5 25.4167 27.5C24.4962 27.5 23.75 26.7538 23.75 25.8333C23.75 24.9129 24.4962 24.1667 25.4167 24.1667C26.3371 24.1667 27.0833 24.9129 27.0833 25.8333Z"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

const Hero1 = () => {
  return (
    <div>
      <div className="">
        <section className="relative py-12 overflow-hidden bg-black sm:pb-16 lg:pb-20 xl:pb-24">
          <div className="px-4 mx-auto relativea sm:px-6 lg:px-8 max-w-7xl">
            <div className="grid items-center grid-cols-1 gap-y-12 lg:grid-cols-2 gap-x-16">
              <div>
                <h1 className="text-4xl font-normal text-white sm:text-4xl lg:text-5xl xl:text-6xl">
                  Thar Global Marketing
                </h1>
                <p className="mt-4 text-lg font-normal text-gray-400 sm:mt-8">
                  Reliable Inverters & Long-Lasting Batteries for Homes and
                  Businesses. अब बिजली कटेगी नहीं, क्योंकि हम लाए हैं भरोसेमंद
                  इन्वर्टर और लंबी उम्र वाली बैटरी।
                </p>

                <a
                  href="https://wa.me/+918290921805?text=Hello%20there!" // Replace with your number & message
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button className="cssbuttons-io-button mt-10">
                    <img
                      alt="whatsapp"
                      src={require("../images/whatsapp.png")}
                      className="w-8 h-8 mr-4"
                    />
                    <span>WhatsApp</span>
                  </button>
                </a>
              </div>

              <div className="relative">
                <div className="absolute inset-0">
                  <svg
                    className="blur-3xl filter opacity-70"
                    style={{ filter: "blur(64px)" }}
                    width="444"
                    height="536"
                    viewBox="0 0 444 536"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M225.919 112.719C343.98 64.6648 389.388 -70.487 437.442 47.574C485.496 165.635 253.266 481.381 135.205 529.435C17.1445 577.488 57.9596 339.654 9.9057 221.593C-38.1482 103.532 107.858 160.773 225.919 112.719Z"
                      fill="url(#c)"
                    />
                    <defs>
                      <linearGradient
                        id="c"
                        x1="82.7339"
                        y1="550.792"
                        x2="-39.945"
                        y2="118.965"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop
                          offset="0%"
                          style={{ stopColor: "var(--color-cyan-500)" }}
                        />
                        <stop
                          offset="100%"
                          style={{ stopColor: "var(--color-purple-500)" }}
                        />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                <div className="absolute inset-0">
                  <img
                    className="object-cover w-full h-full opacity-50"
                    src="https://landingfoliocom.imgix.net/store/collection/dusk/images/noise.png"
                    alt=""
                  />
                </div>

                <img
                  className="relative w-full max-w-md mx-auto"
                  src={require("../images/img.png")}
                  alt=""
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* hero 2 */}

      <section class="py-24">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="mb-14 text-center">
            <span class="py-1 px-4 bg-indigo-100 rounded-full text-xs font-medium text-indigo-600 text-center">
              Features
            </span>
            <h2 class="text-4xl text-center font-bold text-gray-900 py-5">
              हमें क्यों चुनें
            </h2>
            <p class="text-lg font-normal text-gray-500 max-w-md md:max-w-2xl mx-auto">
              Our mission is simple to keep your world running without
              interruptions.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8 lg:gap-y-0 lg:gap-x-8">
            {features.map((feature) => (
              <div
                key={feature.id}
                className="relative w-full text-center max-md:max-w-sm max-md:mx-auto group"
              >
                <div
                  className={`rounded-lg flex justify-center items-center mb-5 w-20 h-20 mx-auto cursor-pointer transition-all duration-500 ${feature.bgColor} ${feature.hoverBgColor}`}
                >
                  {feature.icon}
                </div>
                <h4 className="text-lg font-medium text-gray-900 mb-3 capitalize">
                  {feature.title}
                </h4>
                <p className="text-sm font-normal text-gray-500">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <h1 class="text-3xl font-semibold text-center mx-auto">About our apps</h1>
      <p class="text-sm text-slate-500 text-center mt-2 max-w-md mx-auto px-6">
        A visual collection of our most recent works - each piece crafted with
        intention, emotion and style.
      </p>
      <div class="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8 px-4 md:px-0 py-10">
        <img
          class="max-w-sm w-full rounded-xl h-auto"
          src={require("../images/img.png")}
          alt=""
        />
        <div>
          <h1 class="text-3xl font-semibold">Our Latest features</h1>
          <p class="text-sm text-slate-500 mt-2">
            Ship Beautiful Frontends Without the Overhead — Customizable,
            Scalable and Developer-Friendly UI Components.
          </p>

          <div class="flex flex-col gap-10 mt-6">
            <div class="flex items-center gap-4">
              <div class="size-9 p-2 bg-indigo-50 border border-indigo-200 rounded">
                <img
                  src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/aboutSection/flashEmoji.png"
                  alt=""
                />
              </div>
              <div>
                <h3 class="text-base font-medium text-slate-600">
                  Lightning-Fast Performance
                </h3>
                
              </div>
            </div>
            <div class="flex items-center gap-4">
              <div class="size-9 p-2 bg-indigo-50 border border-indigo-200 rounded">
                <img
                  src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/aboutSection/colorsEmoji.png"
                  alt=""
                />
              </div>
              <div>
                <h3 class="text-base font-medium text-slate-600">
                  Beautifully Designed Components
                </h3>
                 
              </div>
            </div>
            <div class="flex items-center gap-4">
              <div class="size-9 p-2 bg-indigo-50 border border-indigo-200 rounded">
                <img
                  src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/aboutSection/puzzelEmoji.png"
                  alt=""
                />
              </div>
              <div>
                <h3 class="text-base font-medium text-slate-600">
                  Plug-and-Play Integration
                </h3>
                 
              </div>
            </div>
          </div>
        </div>
      </div>

      <section class="bg-[url('https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/hero/gridBackground.png')] w-full bg-no-repeat bg-cover bg-center text-sm pb-44 pt-10">
        <div class="flex items-center gap-2 border border-slate-300 hover:border-slate-400/70 rounded-full w-max mx-auto px-4 py-2 mt-40 md:mt-32">
          <span>New announcement on your inbox</span>
          <button class="flex items-center gap-1 font-medium">
            <span>Read more</span>
            <svg
              width="19"
              height="19"
              viewBox="0 0 19 19"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3.959 9.5h11.083m0 0L9.501 3.958M15.042 9.5l-5.541 5.54"
                stroke="#050040"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
        </div>
        <h5 class="text-4xl md:text-7xl font-medium max-w-[850px] text-center mx-auto mt-8">
          Build apps faster with ui components
        </h5>

        <p class="text-sm md:text-base mx-auto max-w-2xl text-center mt-6 max-md:px-2">
          Build sleek, consistent UIs without wrestling with design systems, our
          components handle the heavy lifting so you can ship faster.
        </p>

        <div class="mx-auto w-full flex items-center justify-center gap-3 mt-4">
          <button class="bg-slate-800 hover:bg-black text-white px-6 py-3 rounded-full font-medium transition">
            Get Started
          </button>
          <button class="flex items-center gap-2 border border-slate-300 hover:bg-slate-200/30 rounded-full px-6 py-3">
            <span>Learn More</span>
            <svg
              width="6"
              height="8"
              viewBox="0 0 6 8"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.25.5 4.75 4l-3.5 3.5"
                stroke="#050040"
                stroke-opacity=".4"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
        </div>
      </section>
    </div>
  );
};

export default Hero1;
