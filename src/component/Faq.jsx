import React from "react";

const faqs = [
  {
    question: "Which inverter is best for my home?",
    answer:
      "👉 The right inverter depends on your power requirement (number of fans, lights, appliances you want to run during a power cut). Our team can help you calculate the load and suggest the best option.",
  },
  {
    question: "How long will the battery last on a full charge?",
    answer:
      "👉 Backup time depends on the battery’s capacity and your power usage. On average, a standard home battery can give 3–8 hours of backup.",
  },
  {
    question: "How long do inverter batteries usually last?",
    answer:
      "👉 With proper maintenance, inverter batteries last 3–5 years. Premium models may last longer.",
  },
  { 
    question: "Do you provide installation services?",
    answer:
      "👉 Yes, we provide complete installation and setup, so you don’t have to worry about anything.",
  },
  {
    question: "How often should I maintain my battery?",
    answer:
      "👉 We recommend checking the water level every 2–3 months and ensuring proper ventilation for longer battery life.",
  },
  {
    question: "Are your inverters and batteries under warranty?",
    answer:
      "👉 Yes, all our products come with manufacturer warranty. Duration may vary from 1 to 5 years depending on the model.",
  },
  {
    question: "Do you offer replacement or buyback for old batteries?",
    answer:
      "👉 Yes, we provide exchange offers on old batteries, which reduces the cost of your new purchase.",
  },
  {
    question: "What should I do if my inverter stops working?",
    answer:
      "👉 Contact our service team immediately. We provide quick repair and replacement support to minimize downtime.",
  },
];

export default function Faq() {
  return (
    <div className="relative w-full bg-white px-6 pt-10 pb-8 mt-8 shadow-xl ring-1 ring-gray-900/5 sm:mx-auto sm:max-w-2xl sm:rounded-lg sm:px-10">
      <div className="mx-auto px-5">
        <div className="flex flex-col items-center">
          <h2 className="mt-5 text-center text-3xl font-bold tracking-tight md:text-5xl">
            FAQ
          </h2>
          <p className="mt-3 text-lg text-neutral-500 md:text-xl">
            Frequently asked questions
          </p>
        </div>

        <div className="mx-auto mt-8 grid max-w-xl divide-y divide-neutral-200">
          {faqs.map((faq, index) => (
            <div key={index} className="py-5">
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
                  <span>{faq.question}</span>
                  <span className="transition group-open:rotate-180">
                    <svg
                      fill="none"
                      height="24"
                      shapeRendering="geometricPrecision"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      viewBox="0 0 24 24"
                      width="24"
                    >
                      <path d="M6 9l6 6 6-6"></path>
                    </svg>
                  </span>
                </summary>
                <p className="group-open:animate-fadeIn mt-3 text-neutral-600">
                  {faq.answer}
                </p>
              </details>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
