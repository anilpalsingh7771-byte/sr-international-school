import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ramesh Kumar",
    role: "Parent of Class VIII Student",
    review:
      "S.R. International School has provided an excellent learning environment. The teachers are supportive and my child has shown remarkable improvement.",
  },
  {
    name: "Sunita Sharma",
    role: "Parent of Class V Student",
    review:
      "The school focuses on academics as well as discipline and values. We are very happy with our child's progress.",
  },
  {
    name: "Amit Verma",
    role: "Parent of Class X Student",
    review:
      "Modern classrooms, experienced teachers and a safe campus make this one of the best schools in the area.",
  },
];

export default function Testimonials() {
  return (
<section
  data-aos="fade-up"
  className="bg-slate-50 py-24"
>   <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">
          <p className="font-bold uppercase tracking-[6px] text-yellow-500">
            Testimonials
          </p>

          <h2 className="mt-4 text-5xl font-extrabold text-blue-950">
            What Parents Say
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-600">
            Parents trust us because we provide quality education,
            discipline and a caring environment for every child.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {testimonials.map((item, index) => (
            <div
              key={index}
               data-aos="zoom-in-up"
               data-aos-delay={index * 150}
              className="rounded-3xl bg-white p-8 shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="mb-4 flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={20}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="text-gray-600 leading-7">
                "{item.review}"
              </p>

              <div className="mt-8 border-t pt-6">
                <h3 className="text-xl font-bold text-blue-950">
                  {item.name}
                </h3>

                <p className="text-yellow-600 font-semibold">
                  {item.role}
                </p>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}