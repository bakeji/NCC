import { app } from "@/lib/firebase.config"
import { uploadImage } from "@/lib/uploadImage"
import { zodResolver } from "@hookform/resolvers/zod"
import { getAuth } from "firebase/auth"
import { useSermons, type Sermon } from '@/lib/hooks/useSermon';
import { addDoc, collection, doc, getFirestore, serverTimestamp, updateDoc } from "firebase/firestore"
import { useEffect, useRef, useState } from "react"
import { useForm, Controller } from "react-hook-form"
import { toast } from "sonner"
import { Upload, X } from 'lucide-react'
import z from "zod"


interface SermonProps {
  initialData?: Sermon |null
  onSuccess?: () => void
}

// ---------- schema ----------

const sermonSchema = z.object({
  title:            z.string().min(1, "Title is required"),
  speaker:          z.string().min(1, "Speaker name is required"),
  date:             z.string().min(1, "Date is required"),
  duration:         z.string().optional(),
  // File when the user picks a new image; undefined when untouched
  videoThumbnail:   z.instanceof(File).optional(),
  videoUrl:         z.url("Please enter a valid URL").min(1, "Video URL is required"),
  description:      z.string().optional(),
  scriptures:       z.string().optional(),
  tags:             z.string().optional(),
})

type SermonFormData = z.infer<typeof sermonSchema>

// ---------- component ----------

export default function SermonForm({ initialData, onSuccess }: SermonProps) {

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },   
    reset,
    watch,
  } = useForm<SermonFormData>({
    resolver: zodResolver(sermonSchema),
    defaultValues: initialData
      ? {
          title:       initialData.title,
          speaker:     initialData.speaker,
          date:        initialData.date,
          duration:    initialData.duration,
          videoUrl:    initialData.videoUrl,
          description: initialData.description,
          scriptures:  initialData.scriptures,
          tags:        initialData.tags,       
          // videoThumbnail intentionally omitted — it's a URL not a File
        }
      : undefined,
  })

  useEffect(() => {
    if (initialData) {
      reset({
        title:       initialData.title,
        speaker:     initialData.speaker,
        date:        initialData.date,
        duration:    initialData.duration,
        videoUrl:    initialData.videoUrl,
        description: initialData.description,
        scriptures:  initialData.scriptures,
        tags:        initialData.tags,         // FIX: was initialData.strings
      })
      // restore existing thumbnail preview
      setExistingThumbnailUrl(initialData.videoThumbnail ?? '')
    } else {
      reset()
      setExistingThumbnailUrl('')
    }
  }, [initialData, reset])

  const [loading, setLoading] = useState(false)

  // Tracks the URL of the thumbnail already saved in the DB (edit mode)
  const [existingThumbnailUrl, setExistingThumbnailUrl] = useState<string>(
    initialData?.videoThumbnail ?? ''
  )

  // Local preview for a newly-selected File
  const [previewUrl, setPreviewUrl] = useState<string>('')

  const inputRef = useRef<HTMLInputElement>(null)

  // ---------- submit ----------

  async function addSermon(data: SermonFormData) {
    setLoading(true)
    try {
      const auth = getAuth(app)
      const db   = getFirestore(app)
      const user = auth.currentUser

      if (!user) {
        toast.error("You must be logged in to add a Sermon")
        return
      }

      // Upload new thumbnail if one was picked, otherwise keep the existing URL
      let thumbnailUrl = existingThumbnailUrl
      if (data.videoThumbnail instanceof File) {
        thumbnailUrl = await uploadImage(data.videoThumbnail)
      }

      const payload = {
        title:          data.title,
        speaker:        data.speaker,    // FIX: was capitalized "Speaker"
        date:           data.date,
        duration:       data.duration ?? '',
        videoThumbnail: thumbnailUrl,    // FIX: was saving a File object
        videoUrl:       data.videoUrl,
        description:    data.description ?? '', // FIX: was capitalized "Description"
        scriptures:     data.scriptures ?? '',
        tags:           data.tags ?? '',
      }

      if (initialData?.id) {
        await updateDoc(doc(db, 'sermons', initialData.id), {
          ...payload,
          updated: serverTimestamp(),
        })
        toast.success('Sermon updated successfully!')
      } else {
        await addDoc(collection(db, 'sermons'), {
          ...payload,
          created: serverTimestamp(),
        })
        toast.success('Sermon uploaded successfully!')
      }

      onSuccess?.()
    } catch (error) {
      toast.error(`Error: ${(error as Error).message}`)
    } finally {
      setLoading(false)
    }
  }

  // ---------- thumbnail helpers ----------

  // The URL to show in the preview: prefer local blob, then existing DB url
  const displayThumbnail = previewUrl || existingThumbnailUrl

  function handleRemoveThumbnail(onChange: (v: undefined) => void) {
    onChange(undefined)
    setPreviewUrl('')
    setExistingThumbnailUrl('')
    if (inputRef.current) inputRef.current.value = ''
  }

  // ---------- render ----------

  return (
    <form onSubmit={handleSubmit(addSermon)} className="space-y-6">

      {/* Sermon Title */}
      <div className="w-full">
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
          Sermon Title <span className="text-red-500 ml-1">*</span>
        </label>
        <input
          id="title"
          type="text"
          placeholder="Enter Sermon title"
          className={`block w-full rounded-lg border ${
            errors.title ? 'border-red-300' : 'border-gray-300'
          } px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors`}
          {...register('title')}
        />
        {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>}
      </div>

      {/* Speaker */}
      <div className="w-full">
        <label htmlFor="speaker" className="block text-sm font-medium text-gray-700 mb-1">
          Speaker <span className="text-red-500 ml-1">*</span>
        </label>
        <input
          id="speaker"
          type="text"
          placeholder="Enter Speaker's Name"
          className={`block w-full rounded-lg border ${
            errors.speaker ? 'border-red-300' : 'border-gray-300'
          } px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors`}
          {...register('speaker')}   // FIX: was register('title')
        />
        {errors.speaker && <p className="mt-1 text-sm text-red-600">{errors.speaker.message}</p>}
      </div>

      {/* Date + Duration */}
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
            Date Preached <span className="text-red-500 ml-1">*</span>
          </label>
          <input
            type="date"
            id="date"
            className={`block w-full rounded-lg border ${
              errors.date ? 'border-red-300' : 'border-gray-300'
            } px-4 py-2.5 text-gray-900 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors`}
            {...register('date')}
          />
          {errors.date && <p className="mt-1 text-sm text-red-600">{errors.date.message}</p>}
        </div>

        <div>
          <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-1">
            Duration
          </label>
          <input
            type="text"
            id="duration"
            placeholder="e.g. 45 mins"
            className={`block w-full rounded-lg border ${
              errors.duration ? 'border-red-300' : 'border-gray-300'
            } px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors`}
            {...register('duration')}
          />
          {errors.duration && <p className="mt-1 text-sm text-red-600">{errors.duration.message}</p>}
        </div>
      </div>

      {/* Video Thumbnail — controlled via Controller so zod sees the File */}
      <Controller
        name="videoThumbnail"
        control={control}
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <div className="w-full">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Video Thumbnail
            </label>

            {displayThumbnail ? (
              /* Preview */
              <div className="relative">
                <div className="overflow-hidden rounded-lg border-2 border-gray-200">
                  <img
                    src={displayThumbnail}
                    alt="Thumbnail preview"
                    className="h-48 w-full object-cover"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveThumbnail(onChange)}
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
                  error ? 'border-red-300' : 'border-gray-300'
                } bg-gray-50 px-6 py-10 hover:bg-gray-100 transition-colors`}
              >
                <Upload className="h-10 w-10 text-gray-400 mb-3" />
                <p className="mb-1 text-sm text-gray-600">
                  <span className="font-semibold text-purple-600">Click to upload</span>{' '}
                  or drag and drop
                </p>
                <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10 MB</p>
              </div>
            )}

            {/* Hidden file input — connected to both RHF and local preview */}
            <input
              ref={inputRef}
              type="file"
              accept="image/png, image/jpeg, image/gif, image/webp"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (!file) return
                onChange(file)                              // tell zod/RHF about the File
                setPreviewUrl(URL.createObjectURL(file))   // show local preview instantly
              }}
            />

            {error && <p className="mt-1 text-sm text-red-600">{error.message}</p>}
            {!error && (
              <p className="mt-1 text-sm text-gray-500">
                Recommended: 16:9 ratio, min 1280×720 px
              </p>
            )}
          </div>
        )}
      />

      {/* Video URL */}
      <div className="w-full">
        <label htmlFor="videoUrl" className="block text-sm font-medium text-gray-700 mb-1">
          Video URL <span className="text-red-500 ml-1">*</span>
        </label>
        <input
          id="videoUrl"
          type="text"
          placeholder="https://youtube.com/....."
          className={`block w-full rounded-lg border ${
            errors.videoUrl ? 'border-red-300' : 'border-gray-300'
          } px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors`}
          {...register('videoUrl')}
        />
        {errors.videoUrl
          ? <p className="mt-1 text-sm text-red-600">{errors.videoUrl.message}</p>
          : <p className="mt-1 text-sm text-gray-500">YouTube, Vimeo, or direct video link</p>
        }
      </div>

      {/* Description */}
      <div className="w-full">
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <textarea
          id="description"
          placeholder="Write sermon description here."
          rows={6}
          className={`block w-full rounded-lg border ${
            errors.description ? 'border-red-300' : 'border-gray-300'
          } px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors resize-none`}
          {...register('description')}
        />
        {errors.description
          ? <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
          : <p className="mt-1 text-sm text-gray-500">Brief description of the sermon message</p>
        }
      </div>

      {/* Scripture References */}
      <div className="w-full">
        <label htmlFor="scriptures" className="block text-sm font-medium text-gray-700 mb-1">
          Scripture References
        </label>
        <input
          id="scriptures"
          type="text"
          placeholder="e.g. John 3:16, Psalm 91:1-3"
          className={`block w-full rounded-lg border ${
            errors.scriptures ? 'border-red-300' : 'border-gray-300'
          } px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors`}
          {...register('scriptures')}
        />
        {errors.scriptures
          ? <p className="mt-1 text-sm text-red-600">{errors.scriptures.message}</p>
          : <p className="mt-1 text-sm text-gray-500">Bible verses referenced in this sermon</p>
        }
      </div>

      {/* Tags */}
      <div className="w-full">
        <label htmlFor="tags" className="block text-sm font-medium text-gray-700 mb-1">
          Tags
        </label>
        <input
          id="tags"
          type="text"
          placeholder="faith, prayer, worship"
          className={`block w-full rounded-lg border ${
            errors.tags ? 'border-red-300' : 'border-gray-300'
          } px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors`}
          {...register('tags')}
        />
        {errors.tags
          ? <p className="mt-1 text-sm text-red-600">{errors.tags.message}</p>
          : <p className="mt-1 text-sm text-gray-500">Comma-separated tags for better searchability</p>
        }
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 pt-4">
        <button
          type="button"
          onClick={() => {
            reset()
            setPreviewUrl('')
            setExistingThumbnailUrl('')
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
            ? initialData ? 'Saving...' : 'Uploading...'
            : initialData ? 'Save Changes' : 'Upload Sermon'
          }
        </button>
      </div>

    </form>
  )
}