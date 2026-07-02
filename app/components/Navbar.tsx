"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full">
      <nav className="mx-auto mt-4 flex w-[95%] max-w-7xl items-center justify-between rounded-2xl border border-white/40 bg-white/85 px-8 py-4 shadow-2xl backdrop-blur-md">

        {/* Logo */}
        <div className="flex items-center gap-4">
          <div className="overflow-hidden rounded-full border-4 border-yellow-400 bg-white p-1 shadow-lg">
            <Image
              src="/images/school-logo.png"
              alt="School Logo"
              width={85}
              height={85}
              priority
              className="rounded-full object-contain"
            />
          </div>

          <div className="hidden md:block">
            <h1 className="text-2xl lg:text-3xl font-extrabold text-blue-950 whitespace-nowrap">
              S.R. INTERNATIONAL SCHOOL
            </h1>

            <p className="font-semibold mx-auto mt-6 max-w-5xl text-lg text-gray-1000">
              Excellence in Education, Building Futures.
            </p>
          </div>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-9 text-lg font-semibold mx-auto mt-6 max-w-5xl text-lg text-gray-1000 ">

          <li>
            <a href="#home" className="hover:text-yellow-500 transition">
              Home
            </a>
          </li>

          <li>
            <a href="#about" className="hover:text-yellow-500 transition">
              About
            </a>
          </li>

          <li>
            <a href="#academics" className="hover:text-yellow-500 transition">
              Academics
            </a>
          </li>

          <li>
            <a href="#faculty" className="hover:text-yellow-500 transition">
              Faculty
            </a>
          </li>

          <li>
            <a href="#gallery" className="hover:text-yellow-500 transition">
              Gallery
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-yellow-500 transition">
              Contact
            </a>
          </li>

        </ul>

        {/* Desktop Button */}
        {/* <button className="hidden lg:block rounded-full bg-yellow-400 px-7 py-3 font-bold hover:bg-yellow-500 transition">
          Apply Now
        </button> */}

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-blue-900"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>

      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="mx-auto mt-2 w-[95%] max-w-7xl rounded-2xl bg-white p-6 shadow-2xl lg:hidden">

          <div className="flex flex-col gap-5 text-lg font-semibold text-blue-900">

            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>

            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>

            <a href="#academics" onClick={() => setMenuOpen(false)}>Academics</a>

            <a href="#faculty" onClick={() => setMenuOpen(false)}>Faculty</a>

            <a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a>

            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>

            <button className="rounded-full bg-yellow-400 py-3 font-bold hover:bg-yellow-500 transition">
              Apply Now
            </button>

          </div>

        </div>
      )}
    </header>
  );
}