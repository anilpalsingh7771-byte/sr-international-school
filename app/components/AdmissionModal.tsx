

"use client";

import AdmissionForm from "./AdmissionForm";
type AdmissionModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function AdmissionModal({
  isOpen,
  onClose,
}: AdmissionModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60 p-4">

      <div className="relative w-full max-w-2xl rounded-3xl bg-white p-8 shadow-2xl">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 text-3xl font-bold text-gray-500 hover:text-red-500"
        >
          ×
        </button>

        <h2 className="mb-2 text-center text-3xl font-extrabold text-blue-950">
          Student Admission Form
        </h2>

        <p className="mb-8 text-center text-gray-600">
          Fill the form below to apply for admission.
        </p>
        <AdmissionForm onSuccess={onClose} />

      </div>

    </div>
  );
}