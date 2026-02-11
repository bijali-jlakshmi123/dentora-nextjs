import React from "react";
import { BlogCardProps } from "@/types/types";
import Image from "next/image";
import Link from "next/link";

export default function BlogCard({
  id,
  img,
  title,
  text,
  date,
}: BlogCardProps) {
  const detailLink = `/blog/${id}`;
  return (
    <div className="group border border-primary-100 rounded-2xl overflow-hidden bg-white hover:shadow-xl transition-all duration-300 flex flex-col h-full">
      {/*img */}
      <Link
        href={detailLink}
        className="block relative overflow-hidden aspect-16/10"
      >
        <Image
          src={img}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>
      {/*content*/}
      <div className="p-6 flex flex-col grow">
        <div className="mb-3 flex items-center gap-2">
          <span className="text-sm font-medium text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
            {date}
          </span>
        </div>
        <Link href={detailLink}>
          <h3 className="card-title mb-3 group-hover:text-primary-600 transition-colors line-clamp-2">
            {title}
          </h3>
        </Link>
        <p className="text-gray-600 mb-6 line-clamp-3">{text}</p>
        <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
          <Link
            href={detailLink}
            className="text-primary-600 hover:text-primary-700 font-semibold inline-flex items-center gap-1 group/btn"
          >
            Read Article
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-4 h-4 transition-transform group-hover/btn:translate-x-1"
            >
              <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"></path>
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
