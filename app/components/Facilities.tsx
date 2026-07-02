import Image from "next/image";

const facilities = [
  {
    title: "Smart Classrooms",
    image: "/images/classroom.png",
    desc: "Digital classrooms equipped with smart boards and interactive learning.",
  },
  {
    title: "Science Laboratory",
    image: "/images/lab.png",
    desc: "Modern Physics, Chemistry.",
  },
  {
    title: "Computer Lab",
    image: "/images/computer.png",
    desc: "Latest computers with high-speed internet connectivity.",
  },
  {
    title: "Library",
    image: "/images/library.png",
    desc: "Thousands of books, journals and digital learning resources.",
  },
  {
    title: "Sports Ground",
    image: "/images/sports.png",
    desc: "Indoor & outdoor sports facilities for overall development.",
  },
  {
    title: "Transport",
    image: "/images/bus.png",
    desc: "Safe and GPS-enabled school buses covering nearby areas.",
  },
];

export default function Facilities() {
  return (
<section
  data-aos="fade-up"
  className="bg-white py-24"
>      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">
          <p className="font-bold uppercase tracking-[6px] text-yellow-500">
            Our Facilities
          </p>

          <h2 className="mt-4 text-5xl font-extrabold text-blue-950">
            World Class Campus Facilities
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-600">
            We provide students with a safe, modern and inspiring
            environment that encourages academic excellence and
            overall personality development.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {facilities.map((item, index) => (

            <div
              key={index}
               data-aos="zoom-in"
               data-aos-delay={index * 100}
              className="overflow-hidden rounded-3xl bg-white shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >

              <div className="relative h-64 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-all duration-700 hover:scale-110"                />

              </div>

              <div className="p-7">

                <h3 className="text-2xl font-bold text-blue-950">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-600">
                  {item.desc}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}