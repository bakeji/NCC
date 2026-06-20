"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";

const prayerSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  email: z.email("Enter a valid email address").optional().or(z.literal("")),
  phone: z.string().optional(),
  requestType: z.string( "Please select a prayer category",),
  request: z.string().min(20, "Please share a bit more — at least 20 characters"),
  isConfidential: z.boolean(),
});

type PrayerFormData = z.infer<typeof prayerSchema>;

const categories = [
  { value: "healing", label: "Healing & Health" },
  { value: "family", label: "Family & Relationships" },
  { value: "finances", label: "Finances & Provision" },
  { value: "salvation", label: "Salvation" },
  { value: "guidance", label: "Guidance & Direction" },
  { value: "thanksgiving", label: "Thanksgiving" },
  { value: "other", label: "Other" },
];

export default function PrayerRequestPage() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<PrayerFormData>({
    resolver: zodResolver(prayerSchema),
    defaultValues: { isConfidential: false },
  });

  const onSubmit = async (data: PrayerFormData) => {
    // Replace with your actual submission logic (e.g. Firestore / EmailJS)
    console.log("Prayer request submitted:", data);
    await new Promise((r) => setTimeout(r, 1000)); // simulate async
    setSubmitted(true);
    reset();
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
     

      {/* Form */}
      <section className="max-w-2xl mx-auto px-6 py-16">
        {submitted ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-[#02066F] mb-3">Request Received</h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Your prayer request has been submitted. Our team will be praying for you. May God answer
              swiftly.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="inline-block bg-[#02066F] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#0A1F44] transition-colors"
            >
              Submit Another Request
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="text-center mb-10">
              <h2 className="text-2xl font-bold text-[#02066F] mb-2">Submit a Prayer Request</h2>
              <p className="text-gray-500">Fill in as much or as little as you&apos;re comfortable sharing.</p>
            </div>

            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                {...register("fullName")}
                placeholder="Your name"
                className={`w-full px-4 py-3 border rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#02066F] transition ${
                  errors.fullName ? "border-red-400 bg-red-50" : "border-gray-200 bg-gray-50"
                }`}
              />
              {errors.fullName && (
                <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>
              )}
            </div>

            {/* Email & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Email <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <input
                  {...register("email")}
                  type="email"
                  placeholder="you@example.com"
                  className={`w-full px-4 py-3 border rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#02066F] transition ${
                    errors.email ? "border-red-400 bg-red-50" : "border-gray-200 bg-gray-50"
                  }`}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Phone <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <input
                  {...register("phone")}
                  type="tel"
                  placeholder="+234 800 000 0000"
                  className="w-full px-4 py-3 border border-gray-200 bg-gray-50 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#02066F] transition"
                />
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Prayer Category <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {categories.map((cat) => (
                  <label
                    key={cat.value}
                    className="flex items-center gap-2 cursor-pointer border border-gray-200 rounded-lg px-3 py-2.5 hover:border-[#02066F] hover:bg-blue-50 transition has-[:checked]:border-[#02066F] has-[:checked]:bg-blue-50"
                  >
                    <input
                      type="radio"
                      value={cat.value}
                      {...register("requestType")}
                      className="accent-[#02066F]"
                    />
                    <span className="text-sm text-gray-700">{cat.label}</span>
                  </label>
                ))}
              </div>
              {errors.requestType && (
                <p className="text-red-500 text-sm mt-1">{errors.requestType.message}</p>
              )}
            </div>

            {/* Request */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Your Prayer Request <span className="text-red-500">*</span>
              </label>
              <textarea
                {...register("request")}
                rows={5}
                placeholder="Share what you'd like us to pray about..."
                className={`w-full px-4 py-3 border rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#02066F] transition resize-none ${
                  errors.request ? "border-red-400 bg-red-50" : "border-gray-200 bg-gray-50"
                }`}
              />
              {errors.request && (
                <p className="text-red-500 text-sm mt-1">{errors.request.message}</p>
              )}
            </div>

            {/* Confidential */}
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                {...register("isConfidential")}
                className="mt-0.5 w-4 h-4 accent-[#02066F]"
              />
              <span className="text-sm text-gray-600 group-hover:text-gray-800 transition">
                Keep this request confidential — share only with the pastoral team
              </span>
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#02066F] text-white py-4 rounded-lg font-semibold text-base hover:bg-[#0A1F44] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? "Submitting..." : "Submit Prayer Request"}
            </button>

            <p className="text-center text-xs text-gray-400">
              All requests are handled with care and respect for your privacy.
            </p>
          </form>
        )}
      </section>

      {/* Scripture banner */}
      <section className=" bg-[#FAFAFA] py-12 text-center px-6">
        <p className="text-[#C9A84C] text-lg font-medium italic max-w-2xl mx-auto">
          &ldquo;The effective, fervent prayer of a righteous man avails much.&rdquo;
        </p>
        <p className="text-[#0A1F44] text-sm mt-2">James 5:16</p>
      </section>
    </main>
  );
}