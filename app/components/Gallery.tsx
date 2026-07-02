"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "./Lightbox";

const gallery = [
  "/images/gallery/gallery1.png",
  "/images/gallery/gallery2.png",
  "/images/gallery/gallery3.png",
  "/images/gallery/gallery4.png",
  "/images/gallery/gallery5.png",
  "/images/gallery/gallery6.png",
  "/images/gallery/gallery7.png",
  "/images/gallery/gallery8.png",
  "/images/gallery/gallery9.png",

];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const nextImage = () => {
    if (selectedImage === null) return;
    setSelectedImage((selectedImage + 1) % gallery.length);
  };

  const prevImage = () => {
    if (selectedImage === null) return;
    setSelectedImage(
      (selectedImage - 1 + gallery.length) % gallery.length
    );
  };

  return (
    <section
      id="gallery"
      data-aos="fade-up"
      className="bg-white py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <div className="text-center">
          <p className="font-bold uppercase tracking-[6px] text-yellow-500">
            Gallery
          </p>

          <h2 className="mt-4 text-5xl font-extrabold text-blue-950">
            Campus Life
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-600">
            Explore memorable moments, modern infrastructure, sports,
            classrooms and activities at S.R. International School.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {gallery.map((image, index) => (
            <div
              key={index}
              data-aos="zoom-in"
              data-aos-delay={index * 100}
              onClick={() => setSelectedImage(index)}
              className="group relative cursor-pointer overflow-hidden rounded-3xl shadow-xl"
            >
              <Image
                src={image}
                alt={`Gallery ${index + 1}`}
                width={500}
                height={400}
                className="h-72 w-full object-cover transition-all duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 flex items-center justify-center bg-blue-950/60 opacity-0 transition duration-500 group-hover:opacity-100">
                <p className="text-xl font-bold text-white">
                  View Campus
                </p>
              </div>
            </div>
          ))}

        </div>

      </div>

      {/* Lightbox */}
      {selectedImage !== null && (
        <Lightbox
          images={gallery}
          currentIndex={selectedImage}
          onClose={() => setSelectedImage(null)}
          onNext={nextImage}
          onPrev={prevImage}
        />
      )}
    </section>
  );
}