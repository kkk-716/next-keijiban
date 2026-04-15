"use client"

import Link from 'next/link'
import { useState } from 'react'
import { Button } from '../ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Textarea } from '../ui/textarea'
import { Post } from "@prisma/client"

interface PostWithAuthor extends Post {
  author: {
    id: string
    name: string
  }
  responses: {
    id: string
    content: string
    createdAt: Date
    author: {
      id: string
      name: string
    }
  }[]
  _count: {
    responses: number
  }
}

interface PostCardProps {
  post: PostWithAuthor
  currentUserId?: string
  isLink?:boolean
  isLoggedIn?: boolean
}

export function PostCard({
  post,  
  isLink,
  isLoggedIn,
}: PostCardProps) {
  const [content, setContent] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async () => {
    setLoading(true)

    try {
      const res = await fetch("/api/responses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content,
          postId: post.id,
        }),
      })

      if (!res.ok) {
        const data = await res.json()
        setError(data.error || "")
        return
      }

      setContent("")
      window.location.reload()
    } finally {
      setLoading(false)
    }
  }

  return (
  <Card className="ring-1 ring-gray-300">
    <CardHeader>
      {isLink ? (
        <Link
          href={`/dashboard/posts/${post.id}`}
          className="hover:underline transition"
        >   
          <CardTitle className="text-lg font-bold">
            {post.title}
          </CardTitle>
        </Link>
      ) : (           
        <CardTitle className="text-lg font-bold">
          {post.title}
        </CardTitle>
      )}
      <CardDescription className="text-sm text-gray-500">
        {post.author.name}・{new Date(post.createdAt).toLocaleString("ja-JP")}
      </CardDescription>
    </CardHeader>
    <CardContent>
      <p className="text-base mt-2">{post.content}</p>
      <p className="text-sm">レス: {post._count.responses}</p>
      <div className="border-t pt-2 mt-2">
        {post.responses.map((res) => (
          <div key={res.id}>
            <CardContent>
              <p className="text-sm mt-1">{res.content}</p>
              <p className="text-xs text-gray-400">{res.author.name}・{new Date(res.createdAt).toLocaleString("ja-JP")}</p>
            </CardContent>
          </div>
        ))}
      </div>
    </CardContent>
    {isLoggedIn && (
      <CardFooter className="w-full p-1">
        <div className="w-full">
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="レスを書く..."
            className="w-full h-10 px-3 py-2 resize-none"
          />
          <Button type="submit"
            onClick={handleSubmit}
            disabled={loading}
            className="w-full mt-2 bg-black text-white hover:bg-gray-800"
            >
            {loading ? "送信中..." : "送信"}
          </Button>
          {error && (
                    <div className="text-red-500">
                      <p className="text-sm text-red-500">{error}</p>
                    </div>
                  )}
        </div>
      </CardFooter>
    )}
</Card>

)
}