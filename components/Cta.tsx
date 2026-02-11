"use client";

import React from "react";
import Image from "next/image";

export default function Cta() {
  return (
    <section className="relative overflow-hidden rounded-3xl">
      {/* Soft glow (does not affect size) */}
      <div className="absolute -top-32 -right-32 size-[360px] rounded-full bg-violet-500/20 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 size-[360px] rounded-full bg-primary-500/20 blur-3xl" />

      {/* Card */}
      <div className="relative flex flex-col lg:flex-row rounded-3xl overflow-hidden bg-white/85 backdrop-blur-md shadow-lg">
        {/* Image */}
        <div className="relative lg:w-1/2 h-[280px] lg:h-auto">
          <Image
            src="/images/cta-img.png"
            alt="Dental appointment"
            width={409}
            height={400}
            className="object-cover w-full h-full"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent lg:hidden" />

          {/* Badge */}
          <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary-700 shadow-sm">
            ⭐ Rated 5.0 on Google
          </span>
        </div>

        {/* Content */}
        <div className="relative lg:w-1/2 px-8 py-12 sm:px-14 sm:py-16 flex flex-col justify-center">
          {/* Accent */}
          <div className="mb-5 flex items-center gap-3">
            <span className="h-1 w-10 rounded-full bg-linear-to-r from-violet-500 to-purple-600" />
            <span className="text-sm font-semibold text-primary-600">
              Book Your Visit
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-gray-900 max-w-xl">
            Get Started Today with
            <span className="text-primary-600"> Expert Dental Care</span>
          </h2>

          <p className="mt-4 max-w-lg text-gray-600">
            Virtual or in-person appointments available. Experience painless,
            modern dentistry with personalized care.
          </p>

          {/* Stats */}
          <div className="mt-8 flex flex-wrap gap-6">
            <div>
              <p className="text-2xl font-bold text-primary-700">1,000+</p>
              <p className="text-xs text-gray-500">Happy Patients</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary-700">15+</p>
              <p className="text-xs text-gray-500">Years Experience</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary-700">98%</p>
              <p className="text-xs text-gray-500">Satisfaction</p>
            </div>
          </div>

          {/* ✅ Buttons (hydration-safe) */}
          <div suppressHydrationWarning className="mt-10 flex flex-wrap gap-4">
            <button
              suppressHydrationWarning
              className="group relative overflow-hidden rounded-2xl bg-primary-600 px-8 py-3 text-sm font-semibold text-white shadow-md hover:bg-primary-700 transition-colors"
            >
              <span className="relative z-10 flex items-center">
                Book an Appointment
                <span className="ml-2 transition-transform group-hover:translate-x-1">
                  →
                </span>
              </span>
              {/* Subtle shine */}
              <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </button>

            <button
              suppressHydrationWarning
              className="rounded-2xl border border-primary-600 px-8 py-3 text-sm font-semibold text-primary-700 hover:bg-primary-50 transition-colors"
            >
              Call Now
            </button>
          </div>

          {/* Trust line */}
          <p className="mt-6 text-xs text-gray-500">
            ✔ No waiting time · ✔ Flexible scheduling · ✔ Trusted care
          </p>
        </div>
      </div>
    </section>
  );
}
