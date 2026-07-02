"use client";

import Image from "next/image";

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-yellow-500">

      {/* Background Glow */}
      <div className="absolute h-[500px] w-[500px] rounded-full bg-yellow-400/20 blur-3xl animate-pulse"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">

        {/* Logo */}
        <div className="rounded-full bg-white p-4 shadow-2xl animate-[bounce_2s_infinite]">
          <Image
            src="/images/school-logo.png"
            alt="School Logo"
            width={120}
            height={120}
            priority
            className="rounded-full"
          />
        </div>

        {/* School Name */}
        <h1 className="mt-8 text-center text-4xl font-extrabold tracking-wide text-white">
          S.R. INTERNATIONAL SCHOOL
        </h1>

        <p className="mt-3 text-lg text-blue-100">
        An English Medium Co-Educational Schoo
         Based on C.B.S.E Curriculum.
        </p>

        {/* Loading Bar */}
        <div className="mt-10 h-2 w-72 overflow-hidden rounded-full bg-white/20">
          <div className="h-full w-full origin-left animate-[loading_1s_linear_forwards] rounded-full bg-yellow-300"></div>
        </div>

      </div>

    </div>
  );
}