import React from "react";
import Image from "next/image";
import Link from "next/link";
import { valuesItems, teamCardItems } from "@/data/data";
import { RiInstagramFill, RiYoutubeFill } from "@remixicon/react";

export default function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="section">
        <div className="container space-y-16 lg:space-y-20">
          {/* Title */}
          <div className="flex flex-wrap gap-8 justify-between items-end">
            <div className="max-w-2xl">
              <h2 className="title">
                Your Journey to a Healthier Smile Starts at Dentora
              </h2>
              <p>
                We are committed to delivering modern, reliable dental solutions
                in a welcoming environment. Your comfort and confidence are
                always our priority.
              </p>
            </div>

            <div className="flex items-center gap-2.5 justify-end">
              <span className="relative w-[31px] h-[48px] border border-primary-600 flex items-center rounded-4xl before:absolute before:top-2.5 before:left-1/2 before:bg-primary-600 before:w-[3px] before:h-2.5 before:-translate-x-1/2 before:animate-bounce" />
              <p className="text-lg font-medium">Scroll down</p>
            </div>
          </div>

          {/* Banner */}
          <div>
            <Image
              src="/images/about-page-banner.png"
              alt="about"
              width={1197}
              height={553}
              className="w-full h-auto object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/*Our Story*/}
      <section className="section">
        <div className="container">
          {/*Title*/}
          <div className="text-center max-w-2xl mx-auto">
            <p className="subtitle">Our Story</p>
            <h2 className="title">
              Our Journey Began with One Mission: Creating Beautiful Smiles
            </h2>
            <p className="mt-1">
              We focus on delivering reliable, modern dental solutions tailored
              to your needs. Your comfort, safety, and satisfaction are at the
              heart of everything we do.
            </p>
          </div>
          {/*images wrapper*/}
          <div className="mt-16 lg:mt-20 flex items-baseline-space-x-20">
            <div className="relative z-10">
              <Image
                src={"/images/about-section-img-2.png"}
                alt="about section image"
                width={593}
                height={518}
                className="rounded-xl rotate-[8deg]"
              />
            </div>
            <div className="bg-primary-600 rounded-xl overflow-hidden">
              <Image
                src={"/images/about-section-img-3.png"}
                alt={"about sec img"}
                width={630}
                height={564}
                className="rounded-xl rotate-[9deg]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section">
        <div className="container">
          <div className="text-center max-w-xl mx-auto">
            <p className="subtitle">Values</p>
            <h2 className="title">Where Our Mission Meets Our Principles</h2>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2">
            {valuesItems.map((item) => (
              <div
                key={item.id}
                className="border border-primary-200 p-6 rounded-lg flex items-start gap-3.5 bg-white"
              >
                <span className="shrink-0 size-12 bg-primary-100 flex items-center justify-center rounded-md text-primary-700">
                  <item.icon />
                </span>

                <div>
                  <h3 className="card-title">{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>

          <Link
            href="/services"
            className="secondary-btn block mt-10 max-w-max mx-auto lg:mt-20"
          >
            BROWSE SERVICES
          </Link>
        </div>
      </section>

      {/* Our Team */}
      <section className="section bg-gradient-to-br from-primary-50 via-white to-primary-100 py-20">
        <div className="container">
          {/* Title */}
          <div className="text-center max-w-xl mx-auto">
            <p className="subtitle text-primary-600">Our Team</p>
            <h2 className="title">
              Get to Know the Professionals Caring for Your Confident Smile
            </h2>
            <p className="text-gray-500 mt-2">
              Professional care designed to help you smile with confidence.
            </p>
          </div>

          {/* Team Grid - 4 in one row */}
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {teamCardItems.map((item) => (
              <div
                key={item.id}
                className="group relative bg-white/70 backdrop-blur-lg p-6 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-4 border border-white/40"
              >
                {/* Image */}
                <div className="relative overflow-hidden rounded-2xl">
                  <Image
                    src={item.img}
                    alt={item.name}
                    width={300}
                    height={280}
                    className="w-full h-auto object-cover rounded-2xl transition duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Content */}
                <div className="mt-6 text-center">
                  <h3 className="text-lg font-semibold text-gray-800 group-hover:text-primary-600 transition">
                    {item.name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-2">{item.text}</p>

                  {/* Social Buttons */}
                  <div className="flex justify-center gap-4 mt-5">
                    {/* Instagram */}
                    <a
                      href="#"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gradient-to-tr from-pink-500 via-red-500 to-yellow-500 text-white p-3 rounded-full shadow-md hover:scale-110 hover:shadow-xl transition-all duration-300"
                    >
                      <RiInstagramFill size={18} />
                    </a>

                    {/* YouTube */}
                    <a
                      href="#"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-red-600 text-white p-3 rounded-full shadow-md hover:bg-red-700 hover:scale-110 hover:shadow-xl transition-all duration-300"
                    >
                      <RiYoutubeFill size={18} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
