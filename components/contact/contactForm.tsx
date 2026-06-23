import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.email("Enter a valid email address"),
  phone: z.string().optional(),
  subject: z.string( "Please select a subject"),
  message: z.string().min(20, "Please write a bit more — at least 20 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const subjects = [
  { value: "general", label: "General Inquiry" },
  { value: "pastoral", label: "Pastoral Care" },
  { value: "membership", label: "Membership" },
  { value: "event", label: "Events" },
  { value: "media", label: "Media & Communications" },
  { value: "giving", label: "Giving & Donations" },
  { value: "other", label: "Other" },
];

interface contactFormProps {
     setSubmitted:  React.Dispatch<React.SetStateAction<boolean>>;
}

export default function ContactForm({setSubmitted}:contactFormProps){
      const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

 const onSubmit = async (data: ContactFormData) => {
  try {
    const res = await fetch("/api/form", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "contact",
        name: data.name,
        email: data.email ,
        phone: data.phone || "",
        subject: data.subject,
        message: data.message,
      }),
    });

    if (!res.ok) {
      toast.error("Failed to send form");
    }
    toast.success('prayer request submitted successfully')
    setSubmitted(true);
    reset();
  } catch (err) {
    console.error(err);
    toast.error("Something went wrong. Please try again.");
  }
};
    return(
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-[#02066F] mb-2">Send Us a Message</h2>
                {/* <p className="text-gray-500">We aim to respond within  working days.</p> */}
              </div>

              {/* Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register("name")}
                    placeholder="Your name"
                    className={`w-full px-4 py-3 border rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#02066F] transition ${
                      errors.name ? "border-red-400 bg-red-50" : "border-gray-200 bg-gray-50"
                    }`}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Email Address <span className="text-red-500">*</span>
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
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Phone Number <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <input
                  {...register("phone")}
                  type="tel"
                  placeholder="+234 800 000 0000"
                  className="w-full px-4 py-3 border border-gray-200 bg-gray-50 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#02066F] transition"
                />
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Subject <span className="text-red-500">*</span>
                </label>
                <select
                  {...register("subject")}
                  className={`w-full px-4 py-3 border rounded-lg text-gray-900 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#02066F] transition appearance-none ${
                    errors.subject ? "border-red-400 bg-red-50" : "border-gray-200"
                  }`}
                >
                  <option value="">Select a subject...</option>
                  {subjects.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
                {errors.subject && (
                  <p className="text-red-500 text-sm mt-1">{errors.subject.message}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  {...register("message")}
                  rows={6}
                  placeholder="How can we help you?"
                  className={`w-full px-4 py-3 border rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#02066F] transition resize-none ${
                    errors.message ? "border-red-400 bg-red-50" : "border-gray-200 bg-gray-50"
                  }`}
                />
                {errors.message && (
                  <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#02066F] text-white py-4 rounded-lg font-semibold text-base hover:bg-[#0A1F44] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
    )
}