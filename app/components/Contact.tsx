"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import toast from "react-hot-toast";

export default function Contact() {
    const form = useRef<HTMLFormElement>(null);

const [loading, setLoading] = useState(false);

const sendEmail = (e: React.FormEvent) => {
  e.preventDefault();

  if (!form.current) return;

  setLoading(true);

  emailjs
    .sendForm(
      "service_5pjgke7",
      "template_fi0yfql",
      form.current,
      "mho0hyeWFFakHad7n"
    )
    .then(() => {
  toast.success("Message Sent Successfully!");

  form.current?.reset();
  setLoading(false);
})
.catch((error) => {
  console.error(error);

  toast.error("Failed to send message!");

  setLoading(false);
});
};
  return (
<section
id="contact"
  data-aos="fade-up"
  className="bg-white py-24"
>   <div className="mx-auto max-w-7xl px-6">
    <div className="text-center">
  <p className="font-extrabold uppercase tracking-[7px] text-yellow-500">
    Contact Us
  </p>

  <h2 className="mt-4 text-5xl font-extrabold text-blue-950">
    Get In Touch
  </h2>

  <p className="mx-auto mt-6 max-w-4xl text-lg text-gray-1000">
    We'd love to hear from you. Contact us for admissions, enquiries,
    or to schedule a campus visit.
  </p>
</div>
<div className="mt-16 grid gap-10 lg:grid-cols-2">
          <div 
           data-aos="fade-right"
           className="space-y-6">

            <div 
             data-aos="fade-right"
             data-aos-delay="100"
             className="flex gap-4 rounded-2xl bg-slate-50 p-6 shadow">
              <MapPin className="text-yellow-500" size={32} />
              <div>
                <h3 className="font-bold text-1xl text-blue-950">Address</h3>
                <p className=" mx-auto mt-6 max-w-4xl text-lg text-gray-1000">
                  S.R. International School,

                  Meewa, Mawana,Uttar Pradesh, India
                </p>
              </div>
            </div>

            <div
            data-aos="fade-right"
            data-aos-delay="200"
            className="flex gap-4 rounded-2xl bg-slate-50 p-6 shadow">
              <Phone className="text-yellow-500" size={32} />
              <div>
                <h3 className="font-bold text-xl text-blue-950">Phone</h3>
                <p className="mx-auto mt-6 max-w-4xl text-lg text-gray-1000">+918755274808,+919411676299,+917078536540</p>
              </div>
            </div>

            <div
             data-aos="fade-right"
             data-aos-delay="300"
             className="flex gap-4 rounded-2xl bg-slate-50 p-6 shadow">
              <Mail className="text-yellow-500" size={32} />
              <div>
                <h3 className="font-bold text-xl text-blue-950">Email</h3>
                <p className="mx-auto mt-6 max-w-4xl text-lg text-gray-1000">
                  srissda2016@gmail.com
                </p>
              </div>
            </div>

            <div 
            data-aos="fade-right"
            data-aos-delay="400"
            className="flex gap-4 rounded-2xl bg-slate-50 p-6 shadow">
              <Clock className="text-yellow-500" size={32} />
              <div>
                <h3 className="font-bold text-xl text-blue-950">Office Hours</h3>
                <p className="mx-auto mt-6 max-w-4xl text-lg text-gray-1000">
                  Monday - Saturday
                  <br />
                  8:00 AM - 3:00 PM
                </p>
              </div>
            </div>

          </div>

          {/* Right Side */}
          {/* Right Side */}
{/* <div
  data-aos="fade-left"
  data-aos-delay="300"
  className="flex items-center justify-center rounded-3xl bg-slate-50 p-8 shadow-xl"
>
  <button
    onClick={() => {
      const event = new CustomEvent("openAdmissionModal");
      window.dispatchEvent(event);
    }}
    className="rounded-xl bg-blue-900 px-10 py-5 text-xl font-bold text-white transition hover:bg-yellow-500 hover:text-black"
  >
    Apply For Admission
  </button>
</div> */}

        </div>

      </div>
    </section>
  );
}