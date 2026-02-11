import Link from "next/link";
import React from "react";
import { servicesItems } from "@/data/data";
import ServicesCard from "@/components/ServicesCard";
import Cta from "@/components/Cta";
export default function Services() {
  return (
    <>
      <section className="relative py-24 bg-linear-to-br from-primary-50 via-white to-primary-100 overflow-hidden">
        <div className="container">
          {/* Header Section */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10 mb-16">
            {/* Left Content */}
            <div className="max-w-2xl">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                Our <span className="text-primary-600">Premium Services</span>
              </h2>

              <p className="text-gray-600 mt-4 text-lg">
                We provide advanced dental treatments with modern technology and
                compassionate care.
              </p>
            </div>

            {/* Button */}
            <Link href="/contact">
              <button className="relative px-8 py-3 rounded-full bg-primary-600 text-white font-medium shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden group">
                <span className="relative z-10">Contact Us</span>

                {/* Animated Shine Effect */}
                <span className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition duration-700"></span>
              </button>
            </Link>
          </div>

          {/* Services Grid */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {servicesItems.map((item) => (
              <div
                key={item.id}
                className="group bg-white/70 backdrop-blur-xl border border-white/40 rounded-3xl p-8 shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-4"
              >
                <ServicesCard {...item} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/*Cta*/}
      <section>
        <div>
          <Cta />
        </div>
      </section>
    </>
  );
}
