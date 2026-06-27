"use client"
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useEffect, useRef, useState } from 'react';
import { getAuth } from 'firebase/auth';
import { addDoc, collection, doc, getFirestore, serverTimestamp, updateDoc } from 'firebase/firestore';
import { app } from '@/lib/firebase.config';
import { toast } from 'sonner';
import { uploadImage } from '@/lib/uploadImage';
import { Upload, X } from 'lucide-react';
import { type Blog } from "@/lib/hooks/useblogs"

// ---------- types ----------

interface BlogFormProps {
  initialData?: Blog | null;
  onSuccess?: () => void;
}

// ---------- schema ----------

const blogSchema = z.object({
  title:    z.string().min(1, 'Title is required').max(100, 'Title must be less than 100 characters'),
  author:   z.string().min(1, 'Author is required'),
  category: z.string().min(1, 'Category is required'),
  image:    z.instanceof(File).optional(),
  authorRole: z.string().min(2, "please enter your role or what you do"),
  bio: z.string().min(1, 'bio is required').max(100, 'bio must be less than 100 characters'),
  excerpt:  z.string().max(200, 'Excerpt must be less than 200 characters').optional(),
  content:  z.string().min(1, 'Content is required'),
});

type BlogFormData = z.infer<typeof blogSchema>;

// ---------- component ----------

export default function BlogForm({ initialData, onSuccess }: BlogFormProps) {

  const categories = [
    { value: 'spiritual-growth', label: 'Spiritual Growth' },
    { value: 'prayer',           label: 'Prayer' },
    { value: 'theology',         label: 'Theology' },
    { value: 'worship',          label: 'Worship' },
    { value: 'family',           label: 'Family' },
  ];

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm<BlogFormData>({
    resolver: zodResolver(blogSchema),
    defaultValues: initialData
      ? {
          title:    initialData.title,
          author:   initialData.author,
          category: initialData.category,
          bio: initialData.bio,
          authorRole:initialData.authorRole,
          excerpt:  initialData.excerpt ?? '',
          content:  initialData.content,
          // image intentionally omitted — it's a stored URL, not a File
        }
      : undefined,
  });

  useEffect(() => {
    if (initialData) {
      reset({
        title:    initialData.title,
        author:   initialData.author,
        category: initialData.category,
        bio: initialData.bio,
        authorRole:initialData.authorRole,
        excerpt:  initialData.excerpt ?? '',
        content:  initialData.content,
      });
      setExistingImageUrl(initialData.image ?? '');
    } else {
      reset();
      setExistingImageUrl('');
    }
  }, [initialData, reset]);

  const [loading, setLoading] = useState(false);

  // URL already saved in Firestore (edit mode)
  const [existingImageUrl, setExistingImageUrl] = useState<string>(
    initialData?.image ?? ''
  );
  // Local blob URL for instant preview before upload
  const [previewUrl, setPreviewUrl] = useState<string>('');

  const inputRef = useRef<HTMLInputElement>(null);

  // Prefer local blob preview; fall back to saved URL
  const displayImage = previewUrl || existingImageUrl;

  function handleRemoveImage(onChange: (v: undefined) => void) {
    onChange(undefined);
    setPreviewUrl('');
    setExistingImageUrl('');
    if (inputRef.current) inputRef.current.value = '';
  }

  // ---------- submit ----------

  async function addBlog(data: BlogFormData) {
    setLoading(true);
    try {
      const auth = getAuth(app);
      const db   = getFirestore(app);
      const user = auth.currentUser;

      if (!user) {
        toast.error('You must be logged in to publish a blog');
        return;
      }

      // Upload new image if one was picked; otherwise keep existing URL
      let imageUrl = existingImageUrl;
      if (data.image instanceof File) {
        imageUrl = await uploadImage(data.image);
      }

      const payload = {
        title:    data.title,
        author:   data.author,
        category: data.category,
        image:    imageUrl,
        authorRole : data.authorRole,
        bio: data.bio,
        excerpt:  data.excerpt ?? '',
        content:  data.content,
      };

      if (initialData?.id) {
        await updateDoc(doc(db, 'blogs', initialData.id), {
          ...payload,
          updated: serverTimestamp(),
        });
        toast.success('Blog updated successfully!');
      } else {
        await addDoc(collection(db, 'blogs'), {
          ...payload,
          created: serverTimestamp(),
        });
        toast.success('Blog published successfully!');
      }

      onSuccess?.();
    } catch (error) {
      toast.error(`Error: ${(error as Error).message}`);
    } finally {
      setLoading(false);
    }
  }

  // ---------- render ----------

  return (
    <form onSubmit={handleSubmit(addBlog)} className="space-y-6">

      {/* Title */}
      <div className="w-full">
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
          Title <span className="text-red-500 ml-1">*</span>
        </label>
        <input
          id="title"
          type="text"
          placeholder="Enter blog title"
          className={`block w-full rounded-lg border ${
            errors.title ? 'border-red-300' : 'border-gray-300'
          } px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors`}
          {...register('title')}
        />
        {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>}
      </div>

      {/* Author */}
      <div className="w-full">
        <label htmlFor="author" className="block text-sm font-medium text-gray-700 mb-1">
          Author <span className="text-red-500 ml-1">*</span>
        </label>
        <input
          id="author"
          type="text"
          placeholder="Enter author name"
          className={`block w-full rounded-lg border ${
            errors.author ? 'border-red-300' : 'border-gray-300'
          } px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors`}
          {...register('author')}
        />
        {errors.author && <p className="mt-1 text-sm text-red-600">{errors.author.message}</p>}
      </div>

         <div className="w-full">
        <label htmlFor="author" className="block text-sm font-medium text-gray-700 mb-1">
          Author's role <span className="text-red-500 ml-1">*</span>
        </label>
        <input
          id="authorRole"
          type="text"
          placeholder="e.g: doctor, pastor, teacher"
          className={`block w-full rounded-lg border ${
            errors.author ? 'border-red-300' : 'border-gray-300'
          } px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors`}
          {...register('authorRole')}
        />
        {errors.authorRole && <p className="mt-1 text-sm text-red-600">{errors.authorRole.message}</p>}
      </div>

         <div className="w-full">
        <label htmlFor="author" className="block text-sm font-medium text-gray-700 mb-1">
          Author's bio <span className="text-red-500 ml-1">*</span>
        </label>
        <input
          id="bio"
          type="text"
          placeholder="a senior pastor in new covenant church"
          className={`block w-full rounded-lg border ${
            errors.author ? 'border-red-300' : 'border-gray-300'
          } px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors`}
          {...register('bio')}
        />
        {errors.bio && <p className="mt-1 text-sm text-red-600">{errors.bio.message}</p>}
      </div>

      {/* Category */}
      <div className="w-full">
        <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
          Category <span className="text-red-500 ml-1">*</span>
        </label>
        <select
          id="category"
          className={`block w-full rounded-lg border ${
            errors.category ? 'border-red-300' : 'border-gray-300'
          } px-4 py-2.5 text-gray-900 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors`}
          {...register('category')}
        >
          <option value="">Select a category</option>
          {categories.map((cat) => (
            <option key={cat.value} value={cat.value}>{cat.label}</option>
          ))}
        </select>
        {errors.category && <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>}
      </div>

      {/* Featured Image — with preview */}
      <Controller
        name="image"
        control={control}
        render={({ field: { onChange }, fieldState: { error } }) => (
          <div className="w-full">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Featured Image
            </label>

            {displayImage ? (
              /* Preview */
              <div className="relative">
                <div className="overflow-hidden rounded-lg border-2 border-gray-200">
                  <img
                    src={displayImage}
                    alt="Featured image preview"
                    className="h-48 w-full object-cover"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveImage(onChange)}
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

            {/* Hidden file input */}
            <input
              ref={inputRef}
              type="file"
              accept="image/png, image/jpeg, image/gif, image/webp"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                onChange(file);                             // tell RHF/Zod about the File
                setPreviewUrl(URL.createObjectURL(file));  // instant local preview
              }}
            />

            {error
              ? <p className="mt-1 text-sm text-red-600">{error.message}</p>
              : <p className="mt-1 text-sm text-gray-500">Upload a featured image for this blog post</p>
            }
          </div>
        )}
      />

      {/* Excerpt */}
      <div className="w-full">
        <label htmlFor="excerpt" className="block text-sm font-medium text-gray-700 mb-1">
          Excerpt
        </label>
        <textarea
          id="excerpt"
          placeholder="Write a brief excerpt..."
          rows={3}
          maxLength={200}
          className={`block w-full rounded-lg border ${
            errors.excerpt ? 'border-red-300' : 'border-gray-300'
          } px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors resize-none`}
          {...register('excerpt')}
        />
        {errors.excerpt
          ? <p className="mt-1 text-sm text-red-600">{errors.excerpt.message}</p>
          : <p className="mt-1 text-sm text-gray-500">A short summary of the blog post (max 200 characters)</p>
        }
      </div>

      {/* Content */}
      <div className="w-full">
        <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-1">
          Content <span className="text-red-500 ml-1">*</span>
        </label>
        <textarea
          id="content"
          placeholder="Write your blog content here..."
          rows={6}
          className={`block w-full rounded-lg border ${
            errors.content ? 'border-red-300' : 'border-gray-300'
          } px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors resize-none`}
          {...register('content')}
        />
        {errors.content
          ? <p className="mt-1 text-sm text-red-600">{errors.content.message}</p>
          : <p className="mt-1 text-sm text-gray-500">Full blog post content</p>
        }
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 pt-4">
        <button
          type="button"
          onClick={() => {
            reset();
            setPreviewUrl('');
            setExistingImageUrl('');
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
            ? initialData ? 'Saving...' : 'Publishing...'
            : initialData ? 'Save Changes' : 'Publish Blog'
          }
        </button>
      </div>

    </form>
  );
}