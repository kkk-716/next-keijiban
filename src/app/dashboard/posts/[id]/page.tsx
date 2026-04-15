import Link from "next/link"
import DeleteButton from "@/components/posts/DeleteButton"
import { Post } from "@prisma/client"

const baseUrl = process.env.NEXTAUTH_URL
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

async function getPost(id: string) {
  const res = await fetch(`${baseUrl}/api/posts/${id}`, {
    cache: "no-store",
  })

  if (!res.ok) {
    return null
  }
  const data: PostWithAuthor = await res.json()
  return data
}

export default async function PostDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const post = await getPost(params.id)

  if (!post) {
    return <div>投稿が見つかりません</div>
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <div className="shadow-md rounded-2xl p-6">
      {/* タイトル */}
      <h1 className="text-3xl font-bold mb-2">
        {post.title}
      </h1>

      {/* 投稿情報 */}
      <div className="text-sm text-gray-500 mb-6 flex justify-between">
        <span>{post.author.name}</span>
        <span>
          {new Date(post.createdAt).toLocaleString("ja-JP")}
        </span>
      </div>

      {/* 本文 */}
      <div className="whitespace-pre-wrap">
        {post.content}
      </div>

      {/* 編集ボタン */}
      <div className="mt-8 flex gap-4">
        <Link
          href={`/dashboard/posts/${post.id}/edit`}
          className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
        >
          編集する
        </Link>

        <DeleteButton id={post.id} />
      </div>
    </div>

      <div className="mt-10">
        <h2 className="text-xl font-bold mb-4">レス</h2>

        {post.responses.length === 0 ? (
          <p className="text-gray-500">まだレスはありません</p>
        ) : (
          <div className="space-y-4">
            {post.responses.map((res) => (
            <div
              key={res.id}
              className="bg-gray-50 border rounded-xl p-4"
            >
              <div className="text-sm text-gray-600">
                {res.author.name}
              </div>

              <div className="whitespace-pre-wrap mt-1 text-gray-700">
                {res.content}
              </div>

              <div className="text-xs text-gray-400 mt-2">
                {new Date(res.createdAt).toLocaleString("ja-JP")}
              </div>
            </div>
          ))}
          </div>
        )}
      </div>
    </div>
  )
}