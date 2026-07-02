import {
  MonitorSmartphone,
  Trophy,
  BookOpen,
  Bus,
  Microscope,
  ShieldCheck,
} from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <MonitorSmartphone size={34} />,
      title: "Smart Classrooms",
      desc: "Interactive digital learning powered by the latest smart classroom technology.",
    },
    {
      icon: <BookOpen size={34} />,
      title: "Academic Excellence",
      desc: "CBSE curriculum delivered by highly qualified and experienced educators.",
    },
    {
      icon: <Microscope size={34} />,
      title: "Advanced Laboratories",
      desc: "Modern Science & Computer labs designed for practical learning.",
    },
    {
      icon: <Trophy size={34} />,
      title: "Sports & Activities",
      desc: "Indoor, outdoor and co-curricular programs for holistic development.",
    },
    {
      icon: <Bus size={34} />,
      title: "Safe Transport",
      desc: "GPS-enabled buses with trained staff ensuring secure travel.",
    },
    {
      icon: <ShieldCheck size={34} />,
      title: "Secure Campus",
      desc: "24×7 CCTV surveillance with a safe and disciplined environment.",
    },
  ];

  return (
    <section
      data-aos="fade-up"
      className="bg-gradient-to-b from-slate-50 via-white to-slate-50 py-28"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <div className="text-center">

          <p className="font-bold uppercase tracking-[8px] text-yellow-500">
            WHY CHOOSE US
          </p>

          <h2 className="mt-5 text-4xl font-extrabold leading-tight text-blue-950 md:text-5xl lg:text-6xl">
            Excellence That
            <br />
            Shapes Future Leaders
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-gray-600">
            We combine academic excellence, modern infrastructure,
            experienced educators, technology-driven learning, and
            value-based education to help every student reach their
            highest potential.
          </p>

        </div>

        {/* Cards */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {features.map((item, index) => (

            <div
              key={index}
              data-aos="zoom-in-up"
              data-aos-delay={index * 120}
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-lg backdrop-blur-sm transition-all duration-500 hover:-translate-y-3 hover:border-yellow-400 hover:shadow-2xl"
            >

              {/* Top Gradient */}
              <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-yellow-400 to-blue-900" />

              {/* Icon */}

              <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-400 to-yellow-500 text-white shadow-xl transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
                {item.icon}
              </div>

              {/* Title */}

              <h3 className="text-2xl font-bold text-blue-950">
                {item.title}
              </h3>

              {/* Description */}

              <p className="mt-5 leading-8 text-gray-600">
                {item.desc}
              </p>

              {/* Learn More */}

              <div className="mt-8 font-semibold text-blue-900 transition-all duration-300 group-hover:text-yellow-500">
                Learn More →
              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}