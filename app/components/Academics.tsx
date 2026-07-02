import {
  GraduationCap,
  BookOpen,
  FlaskConical,
  Trophy,
} from "lucide-react";

const academics = [
  {
    icon: GraduationCap,
    title: "Pre Primary",
    subtitle: "Nursery - UKG",
    desc: "A joyful environment where children learn through activities and creativity.",
  },
  {
    icon: BookOpen,
    title: "Primary School",
    subtitle: "Class I - V",
    desc: "Strong academic foundation with modern teaching methods.",
  },
  {
    icon: FlaskConical,
    title: "Middle School",
    subtitle: "Class VI - X",
    desc: "Focused learning with Science, Mathematics, Languages and Technology.",
  },
  {
    icon: Trophy,
    title: "Senior Secondary",
    subtitle: "Class XI - XII",
    desc: "Prepare students for higher education and successful careers.",
  },
];

export default function Academics() {
  return (
    <section
    id="academics"
      data-aos="fade-up"
      className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-14 text-center">
          <p className="font-semibold uppercase tracking-[6px] text-yellow-500">
            Academics
          </p>

          <h2 className="mt-3 text-5xl font-extrabold text-blue-950">
            Academic Excellence
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-lg text-gray-600">
            We provide quality education from Nursery to Senior Secondary
            with modern classrooms, experienced teachers and holistic learning.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {academics.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                 data-aos="flip-left"
                 data-aos-delay={index * 100}
                className="rounded-3xl bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="mb-6 inline-flex rounded-2xl bg-yellow-100 p-4 transition-all duration-300 group-hover:scale-110">
                  <Icon className="h-10 w-10 text-yellow-500" />
                </div>

                <h3 className="text-2xl font-bold text-blue-950">
                  {item.title}
                </h3>

                <p className="mt-1 font-semibold text-yellow-600">
                  {item.subtitle}
                </p>

                <p className="mt-5 text-gray-600">
                  {item.desc}
                </p>

                <button className="mt-8 rounded-full bg-blue-950 px-6 py-3 font-semibold text-white transition hover:bg-yellow-500">
                  Learn More
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}