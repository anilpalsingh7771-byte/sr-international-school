"use client";

import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import {
  Users,
  GraduationCap,
  Award,
  CalendarDays,
} from "lucide-react";

export default function Stats() {
  const stats = [
    {
      icon: <Users size={42} className="text-yellow-500" />,
      number: 1100,
      suffix: "+",
      title: "Students",
    },
    {
      icon: <GraduationCap size={42} className="text-yellow-500" />,
      number: 30,
      suffix: "+",
      title: "Expert Teachers",
    },
    {
      icon: <Award size={42} className="text-yellow-500" />,
      number: 98,
      suffix: "%",
      title: "Pass Rate",
    },
    {
      icon: <CalendarDays size={42} className="text-yellow-500" />,
      number: 15,
      suffix: "+",
      title: "Years of Excellence",
    },
  ];

  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section
      ref={ref}
      className="relative -mt-20 z-20 pb-20"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid grid-cols-2 gap-6 rounded-[32px] border border-white/30 bg-gradient-to-br from-white via-blue-50 to-yellow-50 p-10 shadow-[0_25px_60px_rgba(0,0,0,0.12)] backdrop-blur-xl md:grid-cols-4">

          {stats.map((item, index) => (
            <div
              key={index}
              data-aos="zoom-in"
              data-aos-delay={index * 100}
              className="group rounded-3xl bg-white/70 p-8 text-center transition-all duration-500 hover:-translate-y-3 hover:bg-white hover:shadow-2xl"
            >
              <div className="mb-5 flex justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                <div className="rounded-2xl bg-yellow-100 p-5 shadow-lg">
                  {item.icon}
                </div>
              </div>

              <h2 className="text-5xl font-black text-blue-950">
                {inView ? (
                  <CountUp
                    end={item.number}
                    duration={2.5}
                  />
                ) : (
                  0
                )}
                {item.suffix}
              </h2>

              <p className="mt-4 text-lg font-semibold tracking-wide text-gray-700">
                {item.title}
              </p>

              <div className="mx-auto mt-4 h-1 w-0 rounded-full bg-yellow-500 transition-all duration-500 group-hover:w-16"></div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}