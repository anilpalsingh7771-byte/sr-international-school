import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-blue-950 text-white">

      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">

        {/* Logo */}
        <div>
          <Image
            src="/images/school-logo.png"
            alt="School Logo"
            width={90}
            height={90}
            className="rounded-full bg-white p-2"
          />

          <h2 className="mt-5 text-2xl font-bold">
            S.R. INTERNATIONAL SCHOOL
          </h2>

          <p className="mt-4 text-gray-300 leading-7">
            Excellence in Education,
            <br />
            Building Futures.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-5 text-xl font-bold text-yellow-400">
            Quick Links
          </h3>

          <ul className="space-y-3 text-gray-300">
            <li className="cursor-pointer hover:text-yellow-400">Home</li>
            <li className="cursor-pointer hover:text-yellow-400">About</li>
            <li className="cursor-pointer hover:text-yellow-400">Academics</li>
            <li className="cursor-pointer hover:text-yellow-400">Gallery</li>
            <li className="cursor-pointer hover:text-yellow-400">Contact</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 text-xl font-bold text-yellow-400">
            Contact Us
          </h3>

          <div className="space-y-4 text-gray-300">
            <p>📞 +91 98765 43210</p>
            <p>📧 info@srschool.in</p>
            <p>📍 Your City, India</p>
            <p>🕘 Mon - Sat : 8:00 AM - 4:00 PM</p>
          </div>
        </div>

        {/* Social */}
        <div>
          <h3 className="mb-5 text-xl font-bold text-yellow-400">
            Follow Us
          </h3>

          <div className="flex gap-4">

            <a
              href="#"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl transition hover:bg-yellow-400"
            >
              👍
            </a>

            <a
              href="#"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl transition hover:bg-yellow-400"
            >
              📸
            </a>

            <a
              href="#"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl transition hover:bg-yellow-400"
            >
              ▶️
            </a>

          </div>
        </div>

      </div>

      <div className="border-t border-blue-800 py-6 text-center text-gray-400">
        © 2025 S.R. International School. All Rights Reserved.
      </div>

    </footer>
  );
}