import React from "react";
import Image from "next/image";
import Link from "next/link";
import { blogPostItems, blogPostPageItems } from "@/data/data";
import BlogCard from "@/components/BlogCard";
import NewsletterForm from "@/components/NewsletterForm";
import { RiArrowRightLine, RiSearchLine, RiTimeLine } from "@remixicon/react";
import Cta from "@/components/Cta";

export default function Blog() {
  return (
    <>
      {/* Header Section */}
      <section className="pt-40 pb-20 bg-linear-to-br from-primary-50 via-white to-primary-50">
        <div className="container text-center">
          <span className="inline-block py-1 px-4 rounded-full bg-primary-100 text-primary-700 text-sm font-semibold mb-6 tracking-wide">
            OUR BLOG
          </span>
          <h1 className="title text-5xl md:text-6xl lg:text-7xl mb-6 font-bold tracking-tight text-gray-900">
            Latest News & <span className="text-primary-600">Insights</span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed">
            Discover tips, guides, and stories from our dental experts to help
            you maintain a healthy and beautiful smile.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 xl:gap-16">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-16">
              {/* Featured Post */}
              <div className="group relative rounded-3xl overflow-hidden bg-white border border-gray-100 shadow-xl hover:shadow-2xl transition-all duration-300">
                <div className="grid md:grid-cols-2 gap-0 h-full">
                  <div className="relative h-64 md:h-auto overflow-hidden">
                    <Image
                      src="/images/blog-page-banner.png"
                      alt="Featured Article"
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="p-8 lg:p-10 flex flex-col justify-center">
                    <div className="flex items-center gap-3 text-sm text-gray-500 mb-4">
                      <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                        Featured
                      </span>
                      <span>September 1, 2024</span>
                    </div>
                    <h2 className="text-2xl lg:text-3xl font-bold mb-4 text-gray-900 group-hover:text-primary-600 transition-colors leading-tight">
                      What to Expect During Your Visit?
                    </h2>
                    <p className="text-gray-600 mb-8 line-clamp-3 leading-relaxed">
                      Your comfort and understanding are our top priorities.
                      From the moment you arrive, we ensure a seamless and
                      stress-free experience, guiding you through every step of
                      your appointment.
                    </p>
                    <Link
                      href="/blog/1"
                      className="inline-flex items-center text-primary-600 font-bold hover:gap-2 transition-all text-lg"
                    >
                      Read Full Article{" "}
                      <RiArrowRightLine className="ml-2 w-5 h-5" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Latest Articles Grid */}
              <div>
                <div className="flex items-center justify-between mb-10">
                  <h2 className="text-3xl font-bold text-gray-900">
                    Latest Articles
                  </h2>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                  {blogPostPageItems.map((item) => (
                    // @ts-ignore
                    <BlogCard key={item.id} {...item} />
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-10">
              {/* Search Widget */}
              <div className="bg-white p-2 rounded-2xl border border-gray-100 shadow-sm">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search articles..."
                    className="w-full pl-12 pr-4 py-4 rounded-xl border-none bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary-100 outline-none transition-all placeholder-gray-400 font-medium"
                  />
                  <RiSearchLine className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                </div>
              </div>

              {/* Trending Posts Widget */}
              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-lg shadow-gray-100/50">
                <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
                  Latest Articles
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                </h3>
                <div className="space-y-8">
                  {blogPostItems.map((item) => (
                    <Link
                      href={`/blog/${item.id}`}
                      key={item.id}
                      className="group flex items-start gap-4"
                    >
                      <div className="relative w-24 h-24 shrink-0 rounded-2xl overflow-hidden bg-gray-100 shadow-sm group-hover:shadow-md transition-all">
                        <div className="w-full h-full relative">
                          <Image
                            src={item.img}
                            alt={item.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                        </div>
                      </div>
                      <div className="py-1">
                        <h4 className="font-bold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-2 text-base mb-2 leading-snug">
                          {item.title}
                        </h4>
                        <span className="text-xs text-gray-500 flex items-center gap-1.5 font-medium">
                          <RiTimeLine className="w-3.5 h-3.5 text-primary-400" />{" "}
                          {item.date}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Newsletter Widget */}
              <NewsletterForm />
            </div>
          </div>
        </div>
      </section>

      {/*cta*/}
      <section>
        <Cta />
      </section>
    </>
  );
}
