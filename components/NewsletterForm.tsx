"use client";

import React from "react";

export default function NewsletterForm() {
  return (
    <div className="bg-primary-600 p-8 rounded-3xl text-white text-center relative overflow-hidden shadow-xl shadow-primary-600/30">
      <div className="relative z-10">
        <h3 className="text-2xl font-bold mb-3">Newsletter</h3>
        <p className="text-primary-100 mb-8 text-sm opacity-90">
          Subscribe to get the latest dental health updates.
        </p>
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="Email address"
            className="w-full px-5 py-3.5 rounded-xl text-gray-900 bg-white/10 border border-white/20 placeholder-white/60 focus:bg-white focus:text-gray-900 focus:placeholder-gray-400 transition-all outline-none backdrop-blur-sm"
          />
          <button className="w-full bg-white text-primary-600 font-bold py-3.5 rounded-xl hover:bg-primary-50 transition-colors shadow-lg shadow-black/5">
            Subscribe Now
          </button>
        </form>
      </div>
      {/* Decorative Elements */}
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-primary-500 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-primary-800 rounded-full blur-3xl opacity-50"></div>
    </div>
  );
}
