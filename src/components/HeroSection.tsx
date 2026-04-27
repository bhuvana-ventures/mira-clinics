"use client";

import React from 'react';

interface HeroSectionProps {
  title: string;
  subtitle: string;
  buttonText: string;
  onButtonClick?: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  title,
  subtitle,
  buttonText,
  onButtonClick,
}) => {
  return (
    <section className="relative bg-gradient-to-b from-blue-50 to-white py-16 px-4 sm:py-24 lg:py-32 flex flex-col items-center justify-center text-center overflow-hidden">
      {/* Decorative background elements for a "medical" feel */}
      <div className="absolute top-0 right-0 -u-translate-y-1/2 u-translate-x-1/4 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 u-translate-y-1/2 -u-translate-x-1/4 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-50" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold tracking-tight text-blue-900 sm:text-5xl lg:text-6xl mb-6">
          {title}
        </h1>
        <p className="text-lg sm:text-xl text-blue-700 max-w-2xl mx-auto mb-10 leading-relaxed">
          {subtitle}
        </p>
        <button
          onClick={onButtonClick}
          className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-semibold rounded-full text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl"
        >
          {buttonText}
        </button>
      </div>

      {/* Subtle bottom border to separate it from the next section */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
    </section>
  );
};

export default HeroSection;
