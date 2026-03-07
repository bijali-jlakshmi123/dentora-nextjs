"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { footerListItems } from "@/data/data";
import {
  RiFacebookFill,
  RiInstagramLine,
  RiTwitterLine,
} from "@remixicon/react";

type FooterLink = {
  label: string;
  path: string;
};

type FooterSection = {
  id: number;
  title: string;
  list: FooterLink[];
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-48 overflow-hidden">
      {/* ===== Dark Blue Gradient Outer Background ===== */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 -z-30" />

      {/* ===== Floating Glow Orbs ===== */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl animate-pulse -z-20" />
      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-primary-500/20 rounded-full blur-3xl animate-pulse delay-1000 -z-20" />

      {/* ===== Double Curved Layer ===== */}
      <div className="absolute top-0 left-0 w-full -translate-y-full">
        <svg viewBox="0 0 1440 120" className="w-full h-24">
          <path
            fill="#1e3a8a"
            d="M0,64L80,74.7C160,85,320,107,480,106.7C640,107,800,85,960,74.7C1120,64,1280,64,1360,64L1440,64L1440,0L0,0Z"
          />
        </svg>
        <svg viewBox="0 0 1440 120" className="w-full h-16 -mt-6">
          <path
            fill="#1e40af"
            d="M0,96L80,90C160,85,320,75,480,64C640,53,800,43,960,53C1120,64,1280,96,1360,112L1440,128V0H0Z"
          />
        </svg>
      </div>

      {/* ===== Inner Panel ===== */}
      <div className="relative bg-blue-50 pt-28 pb-16 rounded-t-[80px] shadow-[0_-40px_100px_rgba(0,0,0,0.4)] backdrop-blur-lg">
        <div className="container divide-y divide-blue-200">
          {/* ================= TOP SECTION ================= */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_0.7fr_0.7fr] gap-20 pb-24">
            {/* Newsletter Glass Card */}
            <div className="bg-white/80 backdrop-blur-md p-10 rounded-3xl shadow-xl border border-white/50 hover:-translate-y-2 transition-all duration-500">
              <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-700 to-primary-600 bg-clip-text text-transparent">
                Join Our Smile Community
              </h3>

              <p className="pt-5 text-blue-900/70 leading-relaxed">
                Get exclusive dental tips and special offers to keep your smile
                healthy and confident.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-3 rounded-full bg-white border border-blue-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                />

                <button className="px-8 py-3 rounded-full bg-gradient-to-r from-blue-600 to-primary-600 text-white font-semibold hover:scale-105 hover:shadow-xl shadow-blue-600/30 transition-all duration-300">
                  Subscribe
                </button>
              </div>
            </div>

            {/* Footer Sections */}
            {(footerListItems as FooterSection[]).map((item) => (
              <div key={item.id} className="group">
                <p className="text-lg font-semibold mb-6 text-blue-900 relative inline-block">
                  {item.title}
                  <span className="absolute left-0 -bottom-1 w-0 h-[3px] bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                </p>

                <ul className="space-y-4 text-blue-800/80">
                  {item.list.map((link, index) => {
                    const isExternal =
                      link.path.startsWith("mailto:") ||
                      link.path.startsWith("tel:");

                    return (
                      <li key={index}>
                        {isExternal ? (
                          <a
                            href={link.path}
                            className="hover:text-blue-600 transition-all duration-300 hover:translate-x-2 inline-block"
                          >
                            {link.label}
                          </a>
                        ) : (
                          <Link
                            href={link.path}
                            className="hover:text-blue-600 transition-all duration-300 hover:translate-x-2 inline-block"
                          >
                            {link.label}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          {/* ================= BOTTOM ================= */}
          <div className="flex items-center justify-between flex-wrap gap-10 pt-10">
            {/* Logo + Social */}
            <div className="flex items-center gap-8">
              <Image
                src="/images/logo.png"
                alt="Dentora Logo"
                width={180}
                height={50}
              />

              <div className="flex gap-6 text-xl">
                {[RiFacebookFill, RiInstagramLine, RiTwitterLine].map(
                  (Icon, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-full bg-white shadow-md hover:bg-blue-600 hover:text-white hover:shadow-blue-600/40 transition-all duration-300 hover:scale-125 cursor-pointer"
                    >
                      <Icon />
                    </div>
                  ),
                )}
              </div>
            </div>

            {/* Copyright */}
            <div className="text-right space-y-2">
              <p className="text-blue-900 text-sm font-medium">
                © {year} Dentora. All rights reserved.
              </p>

              <p className="text-blue-800 text-sm">
                Made with ❤️ by{" "}
                <a
                  href="https://bijali-jayalakshmi-jayan.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold bg-gradient-to-r from-blue-600 to-primary-600 bg-clip-text text-transparent hover:opacity-80 transition"
                >
                  Bijali Jayalakshmi Jayan
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
