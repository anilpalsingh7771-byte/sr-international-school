"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { X } from "lucide-react";
type AdmissionPopupProps = {
  onEnrollClick: () => void;
};

    export default function AdmissionPopup({
  onEnrollClick,
}: AdmissionPopupProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpen(true);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60">
        <div className="relative w-[90%] max-w-[510px] rounded-2xl bg-white p-3 shadow-2xl">


        {/* Close Button */}
        <button
          onClick={() => setOpen(false)}
          className="absolute right-4 top-4 z-20 rounded-full bg-white p-2 shadow-lg hover:bg-gray-100"
        >
          <X size={24} />
        </button>

        {/* Image */}
   <button
  onClick={() => {
    setOpen(false);
    onEnrollClick();
  }}
  className="w-full"
>
  <Image
    src="/images/admission-popup.png"
    alt="Admission Open"
    width={650}
    height={900}
    className="w-full h-auto rounded-xl cursor-pointer"
  />
</button>

      </div>

    </div>
  );
}