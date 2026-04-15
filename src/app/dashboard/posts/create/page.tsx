"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { PostForm } from "@/components/posts/PostForm"

export default function CreatePostPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (data: { title: string; content: string }) => {
    setIsLoading(true)

    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      if (!res.ok) {
        const errorData = await res.json()
        console.error(errorData)
        alert("投稿に失敗しました")
        return
      }

      // 成功後
      router.push("/dashboard")
      router.refresh()
    } catch (error) {
      console.error(error)
      alert("通信エラーが発生しました")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">投稿作成</h1>

      <PostForm onSubmit={handleSubmit} isLoading={isLoading} />
    </div>
  )
}