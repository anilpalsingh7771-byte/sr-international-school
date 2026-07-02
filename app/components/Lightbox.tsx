"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface LightboxProps {
  images: string[];
  currentIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function Lightbox({
  images,
  currentIndex,
  onClose,
  onNext,
  onPrev,
}: LightboxProps) {
  // ESC + Keyboard Support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, onNext, onPrev]);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-2xl animate-fadeIn"
    >
      {/* Close */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        className="absolute top-6 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-white text-black shadow-xl transition hover:scale-110"
      >
        <X size={30} />
      </button>

      {/* Previous */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className="absolute left-6 flex h-14 w-14 items-center justify-center rounded-full bg-white text-black shadow-xl transition hover:scale-110"
      >
        <ChevronLeft size={34} />
      </button>

      {/* Image */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative h-[60vh] w-[45vw] max-w-2xl animate-[zoomIn_.35s_ease]"
      
      >
        <Image
          src={images[currentIndex]}
          alt="Gallery Image"
          fill
          priority
          className="object-contain"
        />
      </div>

      {/* Next */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="absolute right-6 flex h-14 w-14 items-center justify-center rounded-full bg-white text-black shadow-xl transition hover:scale-110"
      >
        <ChevronRight size={34} />
      </button>

      {/* Counter */}
      <div className="absolute bottom-6 rounded-full bg-white/20 px-5 py-2 text-lg font-bold text-white backdrop-blur-md">
        {currentIndex + 1} / {images.length}
      </div>
    </div>
  );
}