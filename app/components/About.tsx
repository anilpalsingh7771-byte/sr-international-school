import Image from "next/image";

import { CheckCircle, Award, BookOpen, Users } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      data-aos="fade-up"
      className="bg-gradient-to-b from-slate-50 to-white py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-20 px-6 lg:grid-cols-2">

        {/* Left Side */}
        <div
          data-aos="zoom-in"
          data-aos-delay="200"
          className="relative"
        >
          <Image
            src="/images/school-hero.png"
            alt="School"
            width={700}
            height={600}
            className="rounded-[35px] object-cover shadow-2xl"
          />

          {/* Experience Card */}
          <div
            data-aos="flip-up"
            data-aos-delay="500"
            className="absolute -bottom-8 left-8 rounded-3xl bg-blue-900 px-8 py-6 text-white shadow-2xl"
          >
            <h2 className="text-5xl font-extrabold">15+</h2>
            <p className="mt-1 text-lg">Years of Excellence</p>
          </div>

          {/* Admission Badge */}
          <div className="absolute top-6 right-6 rounded-full bg-yellow-400 px-6 py-3 text-sm font-bold text-blue-950 shadow-xl">
            Admissions Open 2026-27
          </div>
        </div>

        {/* Right Side */}
        <div
          data-aos="fade-left"
          data-aos-delay="300"
        >
          <p className="font-bold uppercase tracking-[6px] text-yellow-500">
            About Us
          </p>

          <h2 className="mt-4 text-4xl font-extrabold leading-tight text-blue-950 md:text-5xl lg:text-6xl">
            Building Bright
            <br />
            Futures Since 2010
          </h2>

          <p className="mt-8 text-lg leading-9 text-gray-600">
            At <strong>S.R. International School</strong>, we believe education
            is not only about achieving academic excellence but also about
            developing character, confidence, creativity, and leadership. Our
            experienced teachers, smart classrooms, advanced laboratories,
            sports facilities, and value-based learning environment empower
            students to become responsible citizens and future leaders.
          </p>

          {/* Feature Cards */}
          <div className="mt-10 grid gap-5">

            <div className="flex items-center gap-5 rounded-2xl bg-white p-5 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl">
              <Award className="text-yellow-500" size={34} />
              <div>
                <h3 className="font-bold text-blue-950">
                  Academic Excellence
                </h3>
                <p className="text-gray-600">
                  CBSE-based curriculum with outstanding results.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5 rounded-2xl bg-white p-5 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl">
              <BookOpen className="text-yellow-500" size={34} />
              <div>
                <h3 className="font-bold text-blue-950">
                  Smart Learning
                </h3>
                <p className="text-gray-600">
                  Digital classrooms with modern teaching methods.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5 rounded-2xl bg-white p-5 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl">
              <Users className="text-yellow-500" size={34} />
              <div>
                <h3 className="font-bold text-blue-950">
                  Holistic Development
                </h3>
                <p className="text-gray-600">
                  Sports, arts, leadership & personality development.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5 rounded-2xl bg-white p-5 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl">
              <CheckCircle className="text-yellow-500" size={34} />
              <div>
                <h3 className="font-bold text-blue-950">
                  Experienced Faculty
                </h3>
                <p className="text-gray-600">
                  Passionate educators dedicated to every student's success.
                </p>
              </div>
            </div>

          </div>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-5">

           

            <button className="rounded-full border-2 border-blue-900 px-8 py-4 text-lg font-bold text-blue-900 transition hover:bg-blue-900 hover:text-white">
              Download Brochure
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}