"use client";

import Wave from "react-wavify";

export function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[100vh] px-4 text-center overflow-hidden">
      {/* The "window" */}
      <div className="w-[800px] max-w-full bg-white dark:bg-gray-800 rounded-xl shadow-xl overflow-hidden border-4 border-gray-600 animate-fade-in">
        {/* Gray title bar — like a desktop window */}
        <div className="flex items-center gap-2 px-3 py-2 bg-gray-600 dark:bg-gray-700">
          {/* Window title */}
          <span className="ml-2 text-[30px] text-white font-medium">home</span>
        </div>
        {/* Window content */}
        <div className="p-8 min-h-[600px]">
          <h2 className="mt-[100px] font-display text-[80px] font-bold text-gray-900 dark:text-gray-100">
            <span className="font-normal">Hi!</span>  <span className="text-[#ff9900]">I&apos;m Tim</span>
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-300 text-xl">
            I made this because I wanted to learn how to code.
          </p>
        </div>
      </div>
      {/* Wave at the bottom of the page */}
      <div className="absolute bottom-0 left-0 right-0 z-[-1]" style={{ height: "500px" }}>
        <Wave
          fill="url(#waveGradient)"
          paused={false}
          style={{ display: "flex", height: "100%" }}
          options={{ height: 20, amplitude: 40, speed: 0.2, points: 4 }}
        >
          <defs>
            <linearGradient id="waveGradient" gradientTransform="rotate(90)">
              <stop offset="0%" stopColor="#93c5fd" stopOpacity="1" />
              <stop offset="100%" stopColor="#dbeafe" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </Wave>
      </div>
    </section>
  );
}
