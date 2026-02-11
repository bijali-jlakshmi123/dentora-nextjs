"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { navItems } from "@/data/data";
import { RiCloseLine, RiMenuLine } from "@remixicon/react";
import { usePathname } from "next/navigation";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white border-y border-primary-100">
      <div className="container flex items-center justify-between py-4 lg:py-0">
        {/* Logo */}
        <Link href="/">
          <Image
            src="/images/logo.png"
            alt="Logo"
            width={167}
            height={43}
            priority
          />
        </Link>

        {/* Mobile Menu */}
        <nav
          className={`
            lg:hidden
            absolute top-full left-0 w-full
            bg-white/70 backdrop-blur-2xl
            border-y border-gray-200
            transition-all duration-300 ease-in-out
            ${isOpen ? "translate-y-0 opacity-100 visible z-40" : "-translate-y-full opacity-0 invisible -z-10"}
          `}
        >
          <ul className="py-6 flex flex-col items-center gap-4">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`uppercase px-4 py-2 font-medium transition-colors
                    hover:text-primary-600
                    ${pathname === item.href ? "text-primary-600" : ""}
                  `}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop Menu */}
        <nav className="hidden lg:block">
          <ul className="flex items-center gap-12">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className={`
                    font-semibold py-4 block
                    border-b-[3px] border-white
                    hover:border-primary-600 hover:text-primary-600
                    transition-colors
                    ${pathname === item.href ? "border-primary-600! text-primary-600!" : ""}
                  `}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden size-11 flex items-center justify-center
            border border-gray-300 rounded-lg
            hover:bg-gray-100 transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <RiCloseLine size={22} /> : <RiMenuLine size={22} />}
        </button>
      </div>
    </header>
  );
}
