"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { PostForm } from "@/components/posts/PostForm"
import { Post } from "@prisma/client"

export default function EditPostPage({
  params,
}: {
  params: { id: string }
}) {
  const router = useRouter()
  const [post, setPost] = useState<Post | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  // 投稿取得
  useEffect(() => {
    const fetchPost = async () => {
      const res = await fetch(`/api/posts/${params.id}`)
      const data: Post = await res.json()
      setPost(data)
    }
    fetchPost()
  }, [params.id])

  // 更新処理
  const handleSubmit = async (data: {
    title: string
    content: string
  }) => {
    setIsLoading(true)

    try {
      const res = await fetch(`/api/posts/${params.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      if (!res.ok) {
        const err = await res.json()
        console.error(err)
        alert("更新に失敗しました")
        return
      }

      router.push("/dashboard")
      router.refresh()

    } catch (error) {
      console.error(error)
      alert("通信エラー")
    } finally {
      setIsLoading(false)
    }
  }

  if (!post) return <div>読み込み中...</div>

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">投稿編集</h1>

      <PostForm
        initialData={{
          title: post.title,
          content: post.content,
        }}
        onSubmit={handleSubmit}
        isLoading={isLoading}
      />
    </div>
  )
}