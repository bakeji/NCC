"use client"
import { app } from "@/lib/firebase.config";
import { type Event } from "@/lib/hooks/useEvents";
import { uploadImage } from "@/lib/uploadImage";
import { zodResolver } from "@hookform/resolvers/zod";
import { getAuth } from "firebase/auth";
import { addDoc, collection, doc, getFirestore, serverTimestamp, updateDoc } from "firebase/firestore";
import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { Upload, X } from "lucide-react";
import { z } from "zod";

// ---------- types ----------

interface EventFormProps {
  initialData?: Event | null;
  onSuccess?: () => void;
}

// ---------- schema ----------

const eventSchema = z.object({
  title:       z.string().min(1, "Title is required"),
  date:        z.string().min(1, "Date is required"),
  time:        z.string().min(1, "Time is required"),
  location:    z.string().min(1, "Location is required"),
  eventType:   z.string().min(1, "Event type is required"),
  description: z.string().min(1, "Description is required"),
  banner:      z.instanceof(File).optional(),
  link:        z.string().optional(),
  // FIX: optional + length check — empty string bypasses min/max, non-empty must be 11 digits
  contact: z
    .string()
    .optional()
    .refine(
      (val) => !val || val.length === 11,
      { message: "Contact number must be exactly 11 digits" }
    ),
});

type EventFormData = z.infer<typeof eventSchema>;

// ---------- component ----------

export default function EventForm({ initialData, onSuccess }: EventFormProps) {

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm<EventFormData>({
    resolver: zodResolver(eventSchema),
    defaultValues: initialData
      ? {
          title:       initialData.title,
          date:        initialData.date,
          time:        initialData.time,
          location:    initialData.location,
          eventType:   initialData.eventType,
          description: initialData.description,
          link:        initialData.link,
          contact:     initialData.contact,
          // banner intentionally omitted — it's a stored URL, not a File
        }
      : undefined,
  });

  useEffect(() => {
    if (initialData) {
      reset({
        title:       initialData.title,
        date:        initialData.date,
        time:        initialData.time,
        location:    initialData.location,
        eventType:   initialData.eventType,
        description: initialData.description,
        link:        initialData.link,
        contact:     initialData.contact,
      });
      setExistingBannerUrl(initialData.banner ?? "");
    } else {
      reset();
      setExistingBannerUrl("");
    }
  }, [initialData, reset]);

  const [loading, setLoading] = useState(false);

  // URL already saved in Firestore (edit mode)
  const [existingBannerUrl, setExistingBannerUrl] = useState<string>(
    initialData?.banner ?? ""
  );
  // Local blob URL for instant preview before upload
  const [previewUrl, setPreviewUrl] = useState<string>("");

  const inputRef = useRef<HTMLInputElement>(null);

  // The URL to render in the preview — prefer local blob, fall back to saved URL
  const displayBanner = previewUrl || existingBannerUrl;

  function handleRemoveBanner(onChange: (v: undefined) => void) {
    onChange(undefined);
    setPreviewUrl("");
    setExistingBannerUrl("");
    if (inputRef.current) inputRef.current.value = "";
  }

  // ---------- submit ----------

  async function addEvent(data: EventFormData) {
    setLoading(true);
    try {
      const auth = getAuth(app);
      const db   = getFirestore(app);
      const user = auth.currentUser;

      if (!user) {
        toast.error("You must be logged in to create an Event");
        return;
      }

      // Upload new banner if one was picked; otherwise keep existing URL
      let bannerUrl = existingBannerUrl;
      if (data.banner instanceof File) {
        bannerUrl = await uploadImage(data.banner);
      }

      const payload = {
        title:       data.title,
        date:        data.date,
        time:        data.time,
        location:    data.location,
        eventType:   data.eventType,
        description: data.description,
        banner:      bannerUrl,   // FIX: updateDoc was missing this
        link:        data.link ?? "",
        contact:     data.contact ?? "",
      };

      if (initialData?.id) {
        await updateDoc(doc(db, "events", initialData.id), {
          ...payload,
          updated: serverTimestamp(),
        });
        toast.success("Event updated successfully!");
      } else {
        await addDoc(collection(db, "events"), {
          ...payload,
          created: serverTimestamp(),
        });
        toast.success("Event published successfully!");
      }

      onSuccess?.();
    } catch (error) {
      toast.error(`Error: ${(error as Error).message}`);
    } finally {
      setLoading(false);
    }
  }

  // ---------- constants ----------

  const eventTypes = [ 
    { value: "service",       label: "Church Service" },
    { value: "fellowship",    label: "Fellowship" },
    { value: "prayer",        label: "Prayer Meeting" },
    {value:"teaching",        label:'Teaching'},
    {value:"worship",         label:'Worship'},
    { value: "outreach",      label: "Outreach" },
    { value: "youth", label: "Youth Program" },
  ];

  // ---------- render ----------

  return (
    <form onSubmit={handleSubmit(addEvent)} className="space-y-6">

      {/* Event Title */}
      <div className="w-full">
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
          Event Title <span className="text-red-500 ml-1">*</span>
        </label>
        <input
          id="title"
          type="text"
          placeholder="Enter Event title"
          className={`block w-full rounded-lg border ${
            errors.title ? "border-red-300" : "border-gray-300"
          } px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors`}
          {...register("title")}
        />
        {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>}
      </div>

      {/* Date & Time */}
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
            Event Date <span className="text-red-500 ml-1">*</span>
          </label>
          <input
            type="date"
            id="date"
            className={`block w-full rounded-lg border ${
              errors.date ? "border-red-300" : "border-gray-300"  // FIX: was errors.title
            } px-4 py-2.5 text-gray-900 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors`}
            {...register("date")}
          />
          {errors.date && <p className="mt-1 text-sm text-red-600">{errors.date.message}</p>}
        </div>

        <div>
          <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-1">
            Event Time <span className="text-red-500 ml-1">*</span>
          </label>
          <input
            type="time"
            id="time"
            className={`block w-full rounded-lg border ${
              errors.time ? "border-red-300" : "border-gray-300"  // FIX: was errors.title
            } px-4 py-2.5 text-gray-900 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors`}
            {...register("time")}
          />
          {errors.time && <p className="mt-1 text-sm text-red-600">{errors.time.message}</p>}
        </div>
      </div>

      {/* Location */}
      <div className="w-full">
        <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
          Location <span className="text-red-500 ml-1">*</span>
        </label>
        <input
          id="location"
          type="text"
          placeholder="Enter event location"
          className={`block w-full rounded-lg border ${
            errors.location ? "border-red-300" : "border-gray-300"  // FIX: was errors.title
          } px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors`}
          {...register("location")}
        />
        {errors.location && <p className="mt-1 text-sm text-red-600">{errors.location.message}</p>}
      </div>

      {/* Event Type */}
      <div className="w-full">
        <label htmlFor="eventType" className="block text-sm font-medium text-gray-700 mb-1">
          Event Type <span className="text-red-500 ml-1">*</span>
        </label>
        <select
          id="eventType"
          className={`block w-full rounded-lg border ${
            errors.eventType ? "border-red-300" : "border-gray-300"  // FIX: was errors.title
          } px-4 py-2.5 text-gray-900 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors`}
          {...register("eventType")}
        >
          <option value="">Select an event type</option>
          {eventTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
        {errors.eventType && <p className="mt-1 text-sm text-red-600">{errors.eventType.message}</p>}
      </div>

      {/* Event Banner — with preview */}
      <Controller
        name="banner"
        control={control}
        render={({ field: { onChange }, fieldState: { error } }) => (
          <div className="w-full">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Event Banner
            </label>

            {displayBanner ? (
              /* Preview */
              <div className="relative">
                <div className="overflow-hidden rounded-lg border-2 border-gray-200">
                  <img
                    src={displayBanner}
                    alt="Banner preview"
                    className="h-48 w-full object-cover"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveBanner(onChange)}
                  className="absolute top-2 right-2 rounded-full bg-red-500 p-1.5 text-white shadow-lg hover:bg-red-600 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              /* Drop zone */
              <div
                onClick={() => inputRef.current?.click()}
                className={`flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed ${
                  error ? "border-red-300" : "border-gray-300"
                } bg-gray-50 px-6 py-10 hover:bg-gray-100 transition-colors`}
              >
                <Upload className="h-10 w-10 text-gray-400 mb-3" />
                <p className="mb-1 text-sm text-gray-600">
                  <span className="font-semibold text-purple-600">Click to upload</span>{" "}
                  or drag and drop
                </p>
                <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10 MB</p>
              </div>
            )}

            {/* Hidden file input */}
            <input
              ref={inputRef}
              type="file"
              accept="image/png, image/jpeg, image/gif, image/webp"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                onChange(file);                              // tell RHF/zod about the File
                setPreviewUrl(URL.createObjectURL(file));   // instant local preview
              }}
            />

            {error
              ? <p className="mt-1 text-sm text-red-600">{error.message}</p>
              : <p className="mt-1 text-sm text-gray-500">Upload a banner image for this event</p>
            }
          </div>
        )}
      />

      {/* Description */}
      <div className="w-full">
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
          Description <span className="text-red-500 ml-1">*</span>
        </label>
        <textarea
          id="description"
          placeholder="Write your event description here."
          rows={6}
          className={`block w-full rounded-lg border ${
            errors.description ? "border-red-300" : "border-gray-300"
          } px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors resize-none`}
          {...register("description")}
        />
        {errors.description
          ? <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
          : <p className="mt-1 text-sm text-gray-500">Detailed description of event</p>
        }
      </div>

      {/* Registration Link & Contact */}
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="link" className="block text-sm font-medium text-gray-700 mb-1">
            Registration Link <span className="text-gray-400 text-xs">(optional)</span>
          </label>
          <input
            type="text"
            id="link"
            placeholder="https://..."
            className={`block w-full rounded-lg border ${
              errors.link ? "border-red-300" : "border-gray-300"  // FIX: was errors.title
            } px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors`}
            {...register("link")}
          />
          {errors.link && <p className="mt-1 text-sm text-red-600">{errors.link.message}</p>}
        </div>

        <div>
          <label htmlFor="contact" className="block text-sm font-medium text-gray-700 mb-1">
            {/* FIX: label htmlFor was "time", text said "time" */}
            Contact Number <span className="text-gray-400 text-xs">(optional)</span>
          </label>
          <input
            type="tel"
            id="contact"
            placeholder="080 0000 0000"
            className={`block w-full rounded-lg border ${
              errors.contact ? "border-red-300" : "border-gray-300"  // FIX: was errors.title
            } px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors`}
            {...register("contact")}
          />
          {errors.contact && <p className="mt-1 text-sm text-red-600">{errors.contact.message}</p>}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 pt-4">
        <button
          type="button"
          onClick={() => {
            reset();
            setPreviewUrl("");
            setExistingBannerUrl("");
          }}
          className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-purple-700 transition-colors disabled:opacity-60"
        >
          {loading
            ? initialData ? "Saving..." : "Adding..."
            : initialData ? "Save Changes" : "Add Event"
          }
        </button>
      </div>

    </form>
  );
}