"use client";

import { useState } from "react";

const faqs = [
  {
    id: 1,
    category: "General",
    question: "What is an HSRP number plate?",
    answer:
      "HSRP stands for High Security Registration Plate. It is a tamper-proof aluminium number plate mandated by the Ministry of Road Transport and Highways (MoRTH), Government of India. It features a chromium-based hologram, laser-etched permanent identification number, and a non-reusable snap lock — making it highly secure and fraud-resistant.",
  },
  {
    id: 2,
    category: "General",
    question: "Is HSRP mandatory for all vehicles in Tamil Nadu?",
    answer:
      "Yes. The Supreme Court of India has directed that all vehicles, both old and new, must be fitted with HSRP plates. In Tamil Nadu, it is compulsory for all registered vehicles. Non-compliance can result in a fine of ₹5,000 under the Motor Vehicles Act.",
  },
  {
    id: 3,
    category: "Ordering",
    question: "How do I place an order for my number plate?",
    answer:
      "Simply click the 'Booking Now' button at the top of the page, fill in your vehicle registration number and details, choose your plate type, and complete the payment. Our team will process your order immediately and dispatch within hours.",
  },
  {
    id: 4,
    category: "Delivery",
    question: "How fast will I receive my number plate?",
    answer:
      "We offer 1-Day Delivery All Over India. Orders placed before 2 PM are typically dispatched the same day. Most customers in Tamil Nadu receive their plates within 12–24 hours. Pan-India orders arrive within 24–48 hours depending on the location.",
  },
  {
    id: 5,
    category: "Pricing",
    question: "What are the prices for different plate types?",
    answer:
      "Our pricing varies by plate type: Bike Number Plate (Normal) ₹350–₹450, Bike Number Plate (IND) ₹450–₹700, EV Bike Number Plate (IND) ₹450–₹700, and Car Number Plate (IND) ₹600–₹900. Delivery charges are not included in the listed prices. Contact us for bulk or commercial vehicle orders.",
  },
];

export default function FAQSection() {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggle = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <>
      <style>{`
        .faq-answer {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows 0.35s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .faq-answer.open {
          grid-template-rows: 1fr;
        }
        .faq-answer > div {
          overflow: hidden;
        }
        .faq-card {
          transition: box-shadow 0.2s ease, border-color 0.2s ease;
        }
        .faq-card:hover {
          box-shadow: 0 4px 24px 0 rgba(245, 158, 11, 0.10);
        }
        .faq-card.active-card {
          border-color: #FCD34D;
          box-shadow: 0 4px 32px 0 rgba(245, 158, 11, 0.15);
        }
        .shine-badge {
          position: relative;
          overflow: hidden;
        }
        .shine-badge::after {
          content: '';
          position: absolute;
          top: -50%;
          left: -75%;
          width: 50%;
          height: 200%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          transform: skewX(-20deg);
          animation: badgeShine 3s infinite;
        }
        @keyframes badgeShine {
          0% { left: -75%; }
          60%, 100% { left: 125%; }
        }
        .plus-icon {
          transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .plus-icon.rotated {
          transform: rotate(45deg);
        }
        .dot-grid {
          background-image: radial-gradient(circle, #F59E0B 1px, transparent 1px);
          background-size: 32px 32px;
        }
      `}</style>

      <section className="relative bg-white py-20 overflow-hidden" id="faq">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-amber-50 -translate-y-1/2 translate-x-1/3 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-64 rounded-full bg-amber-50 translate-y-1/3 -translate-x-1/4 blur-3xl pointer-events-none" />
        <div className="absolute inset-0 dot-grid opacity-[0.03] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          {/* Header — unchanged */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 shine-badge">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
              </svg>
              Frequently Asked Questions
            </div>

            <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight leading-tight">
              Got{" "}
              <span className="text-amber-500 relative inline-block">
                Questions?
                <svg className="absolute -bottom-1 left-0 w-full" height="6" viewBox="0 0 200 6" fill="none">
                  <path d="M0 3 Q50 0 100 3 Q150 6 200 3" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                </svg>
              </span>{" "}
              We Have Answers.
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto leading-relaxed">
              Everything you need to know about HSRP number plates, ordering, delivery, and compliance.
            </p>
          </div>

          {/* FAQ Items */}
          <div className="space-y-3">
            {faqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`faq-card rounded-2xl border bg-white overflow-hidden ${
                    isOpen ? "active-card border-amber-300" : "border-gray-100"
                  }`}
                >
                  {/* Question Row */}
                  <button
                    onClick={() => toggle(faq.id)}
                    className="w-full flex items-start gap-4 px-6 py-5 text-left group"
                  >
                    {/* Text */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${
                            isOpen
                              ? "bg-amber-100 text-amber-700"
                              : "bg-gray-100 text-gray-400"
                          }`}
                        >
                          {faq.category}
                        </span>
                      </div>
                      <p
                        className={`text-base font-semibold leading-snug transition-colors duration-200 ${
                          isOpen ? "text-gray-900" : "text-gray-700 group-hover:text-gray-900"
                        }`}
                      >
                        {faq.question}
                      </p>
                    </div>

                    {/* Plus/Minus icon */}
                    <span
                      className={`shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 mt-0.5 ${
                        isOpen
                          ? "border-amber-400 bg-amber-400 text-gray-900"
                          : "border-gray-200 text-gray-400 group-hover:border-amber-300 group-hover:text-amber-500"
                      }`}
                    >
                      <svg
                        className={`w-4 h-4 plus-icon ${isOpen ? "rotated" : ""}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                      </svg>
                    </span>
                  </button>

                  {/* Answer */}
                  <div className={`faq-answer ${isOpen ? "open" : ""}`}>
                    <div>
                      <div className="px-6 pb-5">
                        <div className="h-px bg-amber-100 mb-4" />
                        <p className="text-gray-500 text-sm leading-relaxed">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Still have questions CTA */}
          {/* <div className="mt-12 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-500 p-8 text-center relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `repeating-linear-gradient(45deg, #000 0px, #000 1px, transparent 1px, transparent 14px)`,
              }}
            />
            <div className="relative z-10">
              <div className="w-14 h-14 bg-white bg-opacity-30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="text-2xl font-extrabold text-gray-900 mb-2">
                Still have questions?
              </h3>
              <p className="text-gray-800 text-sm mb-6 max-w-sm mx-auto leading-relaxed">
                Our team is ready to help you. Reach out via phone or WhatsApp — we respond within minutes.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href="tel:+919443447469"
                  className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-bold px-6 py-3 rounded-xl transition-all duration-200 hover:scale-105 text-sm w-full sm:w-auto justify-center"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  +91 94434 47469
                </a>
                <a
                  href="https://wa.me/919443447469"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-900 font-bold px-6 py-3 rounded-xl transition-all duration-200 hover:scale-105 text-sm w-full sm:w-auto justify-center border border-white"
                >
                  <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div> */}

        </div>
      </section>
    </>
  );
}