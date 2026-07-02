"use client";


import { FaWhatsapp } from "react-icons/fa";export default function WhatsAppButton() {
  const phoneNumber = "918755274808"; // 👈 Yahan apna WhatsApp number daalna

  return (
    <a
      href={`https://wa.me/${918755274808}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-24 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-green-600"
    >
     <FaWhatsapp  size={28} />
    </a>
  );
}