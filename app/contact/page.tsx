"use client";

import { useState } from "react";
import Image from "next/image";
import { contactListItems, faqItems, formDromdownItems } from "@/data/data";
import {
  RiAddLine,
  RiSubtractLine,
  RiArrowRightLine,
  RiSendPlaneFill,
  RiCalendarCheckLine,
  RiMapPinLine,
} from "@remixicon/react";

export default function Contact() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (id: number) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center bg-gray-900 overflow-hidden">
        <Image
          src="/images/about-page-banner.png" // Fallback or use a relevant image if available
          alt="Contact Us"
          fill
          className="object-cover opacity-40"
          priority
        />
        {/* Abstract shapes/gradients for modern feel */}
        <div className="absolute top-0 left-0 w-full h-full bg-linear-to-b from-transparent via-transparent to-white/10 pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-primary-500/20 rounded-full blur-3xl" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <span className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-semibold tracking-wider uppercase mb-4 animate-fade-in-up">
            Get In Touch
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            We're Here to Help You <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary-400 to-blue-300">
              Smile Brighter
            </span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Have questions about our services or need to schedule an
            appointment? Our friendly team is ready to assist you.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 container relative z-20 -mt-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {contactListItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="group bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300 border border-gray-100 hover:-translate-y-2 flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary-50 text-primary-600 flex items-center justify-center mb-6 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-500 font-medium leading-relaxed">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Booking & Contact Form Section */}
      <section id="appointment" className="py-20 bg-gray-50">
        <div className="container">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-stretch">
            {/* Form Side */}
            <div className="lg:w-1/2 bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100 order-2 lg:order-1">
              <div className="mb-10">
                <span className="text-primary-600 font-semibold tracking-wider uppercase text-sm">
                  Book an Appointment
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
                  Send Us A Message
                </h2>
                <p className="text-gray-500 mt-4 leading-relaxed">
                  Fill out the form below and we'll get back to you shortly to
                  confirm your appointment or answer your queries.
                </p>
              </div>

              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label
                      htmlFor="name"
                      className="text-sm font-medium text-gray-700"
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-5 py-3 rounded-xl bg-gray-50 border-transparent focus:bg-white focus:border-primary-500 focus:ring-0 transition-all duration-200"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="phone"
                      className="text-sm font-medium text-gray-700"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      className="w-full px-5 py-3 rounded-xl bg-gray-50 border-transparent focus:bg-white focus:border-primary-500 focus:ring-0 transition-all duration-200"
                      placeholder="(555) 000-0000"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="text-sm font-medium text-gray-700"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-5 py-3 rounded-xl bg-gray-50 border-transparent focus:bg-white focus:border-primary-500 focus:ring-0 transition-all duration-200"
                    placeholder="john@example.com"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="service"
                    className="text-sm font-medium text-gray-700"
                  >
                    Service Interested In
                  </label>
                  <div className="relative">
                    <select
                      id="service"
                      className="w-full px-5 py-3 rounded-xl bg-gray-50 border-transparent focus:bg-white focus:border-primary-500 focus:ring-0 transition-all duration-200 appearance-none text-gray-600"
                    >
                      <option value="">Select a service...</option>
                      {formDromdownItems.map((service, idx) => (
                        <option key={idx} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-gray-500">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                        <path
                          d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                          clipRule="evenodd"
                          fillRule="evenodd"
                        ></path>
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="text-sm font-medium text-gray-700"
                  >
                    Message (Optional)
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-5 py-3 rounded-xl bg-gray-50 border-transparent focus:bg-white focus:border-primary-500 focus:ring-0 transition-all duration-200 resize-none"
                    placeholder="Tell us more about your needs..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 px-8 bg-primary-600 text-white font-bold rounded-xl shadow-lg shadow-primary-600/30 hover:bg-primary-700 hover:shadow-primary-600/40 transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <RiSendPlaneFill className="w-5 h-5" />
                  Send Message
                </button>
              </form>
            </div>

            {/* Image/Info Side */}
            <div className="lg:w-1/2 order-1 lg:order-2 flex flex-col justify-center">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl h-full min-h-[400px]">
                <Image
                  src="/images/cta-img.png" // Fallback or use a relevant image
                  alt="Dental Office"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent flex flex-col justify-end p-10">
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl transform transition-transform hover:scale-105 duration-300">
                    <div className="flex items-center gap-4 text-white mb-2">
                      <div className="p-2 bg-primary-600 rounded-lg">
                        <RiCalendarCheckLine className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-wider font-semibold opacity-80">
                          Opening Hours
                        </p>
                        <p className="font-bold text-lg">
                          Mon - Fri: 9am - 6pm
                        </p>
                      </div>
                    </div>
                    <p className="text-white/70 text-sm ml-[52px]">
                      Weekend appointments available upon request for
                      emergencies.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="container max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-primary-600 font-semibold tracking-wider uppercase text-sm bg-primary-50 px-4 py-2 rounded-full">
              Common Questions
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-6 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-500 text-lg">
              Find answers to the most common questions about our dental
              services.
            </p>
          </div>

          <div className="space-y-4">
            {faqItems.map((item) => (
              <div
                key={item.id}
                className={`border border-gray-100 rounded-2xl transition-all duration-300 overflow-hidden ${
                  openFaq === item.id
                    ? "bg-white shadow-lg shadow-gray-200/50 border-transparent"
                    : "bg-gray-50 hover:bg-white hover:shadow-md"
                }`}
              >
                <button
                  onClick={() => toggleFaq(item.id)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <span className="text-lg font-bold text-gray-900 pr-8">
                    {item.title}
                  </span>
                  <span
                    className={`p-2 rounded-full transition-colors duration-300 ${
                      openFaq === item.id
                        ? "bg-primary-600 text-white"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {openFaq === item.id ? (
                      <RiSubtractLine className="w-5 h-5" />
                    ) : (
                      <RiAddLine className="w-5 h-5" />
                    )}
                  </span>
                </button>
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    openFaq === item.id
                      ? "max-h-96 opacity-100 pb-6"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="px-6 text-gray-600 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-6">
              Still have questions? We're simpler to talk to.
            </p>
            <a
              href="#appointment"
              className="inline-flex items-center gap-2 text-primary-600 font-bold hover:text-primary-700 hover:underline underline-offset-4"
            >
              Contact Support <RiArrowRightLine className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Map Section (Visual Representation) */}
      <section className="h-[500px] relative w-full">
        <iframe
          width="100%"
          height="100%"
          title="map"
          className="absolute inset-0 w-full h-full"
          frameBorder={0}
          scrolling="no"
          src="https://maps.google.com/maps?q=5778+New+York,+ID+1235+US&t=&z=13&ie=UTF8&iwloc=&output=embed"
          style={{ filter: "grayscale(0.3) contrast(1.1)" }}
        />
        <div className="absolute inset-0 bg-linear-to-t from-white/50 to-transparent pointer-events-none" />

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none p-4">
          <div className="bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-2xl shadow-gray-200/50 relative z-10 text-center max-w-sm w-full mx-auto pointer-events-auto border border-white/50 transform hover:-translate-y-1 transition-all duration-300">
            <div className="w-16 h-16 bg-primary-50 text-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-iner">
              <RiMapPinLine className="w-8 h-8" />
            </div>
            <h4 className="text-2xl font-bold text-gray-900 mb-2">
              Our Location
            </h4>
            <p className="text-gray-500 font-medium mb-8">
              5778 New York, ID 1235 US
            </p>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=5778+New+York,+ID+1235+US"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full px-6 py-3.5 bg-gray-900 text-white rounded-xl text-sm font-bold tracking-wide hover:bg-gray-800 transition-all shadow-lg shadow-gray-900/20"
            >
              Get Directions
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
