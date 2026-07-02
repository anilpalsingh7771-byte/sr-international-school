import Image from "next/image";
import { GraduationCap, Award } from "lucide-react";

const faculty = [
  {
    name: "Mr. Sumit Rawal",
    role: "Principal",
    image: "/images/faculty/principal.png",
    qualification: "M.Ed, Ph.D",
    experience: "10+ Years",
  },
  {
    name: "Shiv Kumar",
    role: "Mathematics Teacher",
    image: "/images/faculty/teacher1.png",
    qualification: "M.Sc, B.Ed",
    experience: "6+ Years",
  },
  {
    name: "Suraj Kumar",
    role: "Biology Teacher",
    image: "/images/faculty/teacher2.png",
    qualification: "M.Sc",
    experience: "6+ Years",
  },
  {
    name: "Quayum Khan",
    role: "English Teacher",
    image: "/images/faculty/teacher3.png",
    qualification: "M.A English",
    experience: "8+ Years",
  },
  {
    name: "Rahul Kumar",
    role: "Computer Teacher",
    image: "/images/faculty/teacher4.png",
    qualification: "MCA",
    experience: "7+ Years",
  },
  {
    name: "Anjali Gupta",
    role: "Social Science Teacher",
    image: "/images/faculty/teacher5.png",
    qualification: "M.A, B.Ed",
    experience: "11+ Years",
  },
];

export default function Faculty() {
  return (
<section
id="faculty"
  data-aos="fade-right"
  className="bg-slate-50 py-24"
>   <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">
          <p className="font-bold uppercase tracking-[6px] text-yellow-500">
            Our Faculty
          </p>

          <h2 className="mt-4 text-5xl font-extrabold text-blue-950">
            Meet Our Experienced Teachers
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-600">
            Our dedicated faculty members inspire students with knowledge,
            discipline and innovation while creating a positive learning
            environment.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {faculty.map((teacher, index) => (
            <div
              key={index}
               data-aos="flip-left"
               data-aos-delay={index * 100}
              className="rounded-3xl bg-white p-8 text-center shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >

              <div className="mx-auto h-40 w-40 overflow-hidden rounded-full border-4 border-yellow-400 shadow-lg">

                <Image
                  src={teacher.image}
                  alt={teacher.name}
                  width={200}
                  height={200}
                  className="h-full w-full object-cover"
                />

              </div>

              <h3 className="mt-6 text-2xl font-bold text-blue-950">
                {teacher.name}
              </h3>

              <p className="mt-2 font-semibold text-yellow-600">
                {teacher.role}
              </p>

              <div className="mt-6 space-y-3 text-gray-600">

                <div className="flex items-center justify-center gap-2">
                  <GraduationCap size={20} className="text-blue-900" />
                  <span>{teacher.qualification}</span>
                </div>

                <div className="flex items-center justify-center gap-2">
                  <Award size={20} className="text-blue-900" />
                  <span>{teacher.experience}</span>
                </div>

              </div>

              <button className="mt-8 rounded-full bg-blue-900 px-6 py-3 font-semibold text-white transition hover:bg-yellow-500 hover:text-black">
                View Profile
              </button>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}