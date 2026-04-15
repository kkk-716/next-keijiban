import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { postSchema } from "@/lib/validations"

interface PostFormData {
  title: string
  content: string
}

interface PostFormProps {
  initialData?: PostFormData
  onSubmit: (data: PostFormData) => Promise<void>
  isLoading?: boolean
}

export function PostForm({
  initialData,
  onSubmit,
  isLoading = false
}: PostFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<PostFormData>({
    resolver: zodResolver(postSchema),
    defaultValues: initialData
  })
  
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label htmlFor="title" className="block text-sm font-medium">
          タイトル
        </label>
        <input
          {...register("title")}
          type="text"
          className="mt-1 block w-full rounded-md border border-gray-300 px-2 py-2"
        />
        {errors.title && (
          <p className="text-red-600 text-sm">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="content" className="block text-sm font-medium">
          本文
        </label>
        <textarea
          {...register("content")}
          rows={5}
          className="mt-1 block w-full rounded-md border border-gray-300 px-2 py-2"
        />
        {errors.content && (
          <p className="text-red-600 text-sm">{errors.content.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition disabled:opacity-50"
      >
        {isLoading ? "送信中..." : "投稿する"}
      </button>
    </form>
  )
}
