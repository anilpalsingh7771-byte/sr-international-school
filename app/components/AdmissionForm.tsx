"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";

    type AdmissionFormProps = {
  onSuccess: () => void;
};

export default function AdmissionForm({
  onSuccess,
}: AdmissionFormProps) {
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
  toast.success("Admission Form Submitted Successfully!");

  form.current?.reset();

  setLoading(false);

  onSuccess();
})
      .catch(() => {
        toast.error("Failed!");
        setLoading(false);
      });
  };

  return (
    <form ref={form} onSubmit={sendEmail} className="space-y-4">

      <input
        type="text"
        name="student_name"
        placeholder="Student Name"
        className="w-full rounded-lg border p-3"
        required
      />

      <input
        type="text"
        name="father_name"
        placeholder="Father Name"
        className="w-full rounded-lg border p-3"
        required
      />

      <input
        type="tel"
        name="phone"
        placeholder="Phone Number"
        className="w-full rounded-lg border p-3"
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        className="w-full rounded-lg border p-3"
      />

     <select
  name="class"
  className="w-full rounded-lg border p-3"
  required
>
  <option value="">Select Class</option>
  <option>Nursery</option>
  <option>LKG</option>
  <option>UKG</option>
  <option>Class 1</option>
  <option>Class 2</option>
  <option>Class 3</option>
  <option>Class 4</option>
  <option>Class 5</option>
  <option>Class 6</option>
  <option>Class 7</option>
  <option>Class 8</option>
  <option>Class 9</option>
  <option>Class 10</option>
  <option>Class 11</option>
  <option>Class 12</option>
</select>
<input
  type="text"
  name="address"
  placeholder="Address"
  className="w-full rounded-lg border p-3"
  required
/>
<input
  type="date"
  name="dob"
  className="w-full rounded-lg border p-3"
  required
/>
<select
  name="gender"
  className="w-full rounded-lg border p-3"
  required
>
  <option value="">Select Gender</option>
  <option value="Male">Male</option>
  <option value="Female">Female</option>
  <option value="Other">Other</option>
</select>
<input
  type="text"
  name="previous_school"
  placeholder="Previous School Name"
  className="w-full rounded-lg border p-3"
/>
      <textarea
        name="message"
        placeholder="Message"
        rows={4}
        className="w-full rounded-lg border p-3"
      />

      <button
        type="submit"
        className="w-full rounded-lg bg-blue-900 py-3 font-bold text-white"
      >
        {loading ? "Submitting..." : "Submit Admission Form"}
      </button>

    </form>
  );
}