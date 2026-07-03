


import Image from "next/image";
type HeroProps = { 
  onApplyClick: () => void;
};

export default function Hero({ onApplyClick }: HeroProps) {


  return (
  <section
  id="home"
  data-aos="fade-up"
  className="relative flex min-h-screen items-center overflow-hidden pt-28"
>
      {/* Background Image */}
      <Image
        src="/images/school-hero.png"
        alt="S.R. International School"
        fill
        priority
        className="object-cover object-center"
      />

      {/* Premium Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/60 via-white/25 to-transparent"></div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 lg:px-12">
        <div 
        data-aos="fade-right"
        data-aos-delay="200"
        className="max-w-xl">
 <br />
          {/* Welcome */}
          <p className="mb-5 text-3xl font-extrabold uppercase tracking-[px] text-yellow-500 md:text-3xl lg:text-4.1xl">
  Welcome To
</p>
 
          {/* Heading */}
          <h1
           data-aos="fade-right"
           data-aos-delay="300"
           className="text-8xl font-extrabold leading-tight text-red-950 md:text-7xl lg:text-8xl">
            S.R.
          </h1>
           {/* Heading */}
          <h1
           data-aos="fade-right"
           data-aos-delay="300"
           className="text-5xl font-extrabold leading-tight text-red-900 md:text-5xl lg:text-5xl">
            International School
            
          </h1>

             {/* Tagline */}
             < h2
             data-aos="fade-right"
             data-aos-delay="500"
             className=" text-2xl font-semibold text-grey-600 md:text-2xl">
            An English Medium Co-Educational School 
            <br/>
            Based on C.B.S.E Curriculum
              
             </ h2>

          {/* Description */}
          <p
           data-aos="fade-right"
           data-aos-delay="700"
           className="mt-6 text-2.4x1 font-semibold leading-8 text-gray-850">
               At S.R. International School, we believe every child has the potential to
              achieve greatness. Our mission is to nurture young minds through strong moral values. With experienced educators, modern
              classrooms, advanced laboratories, sports facilities, and a student-focused
              approach, we prepare every learner to become a confident, responsible, and
              successful leader of tomorrow. 
          </p>

          {/* Buttons */}
          <div
           data-aos="fade-up"
           data-aos-delay="900"
           className="mt-10 flex flex-wrap gap-5">

            <button
            onClick={onApplyClick}
             className="rounded-full bg-yellow-500 px-8 py-4 text-lg font-bold text-white shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:bg-blue-900">
              Apply Now
            </button>

            <button className="rounded-full border-2 border-blue-900 bg-white px-8 py-4 text-lg font-semibold text-blue-900 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-900 hover:text-white">
              Explore Campus
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}