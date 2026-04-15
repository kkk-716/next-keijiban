import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { PostList } from "@/components/posts/PostList"
import { prisma } from "@/lib/prisma"
import Link from "next/link"
const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000"

async function getMyPosts(userId: string, page: number) {
  const res = await fetch(
    `${baseUrl}/api/posts?authorId=${userId}&page=${page}`,
    { cache: "no-store" }
  )
  return res.json()
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: { page?: string }
}) {
  const session = await getServerSession(authOptions)
  console.log(session)
  const user = await prisma.user.findUnique({
    where: { email: session?.user?.email ?? ""}
  })

  if (!user?.id) {
    return <div>ログインしてください</div>
  }

  const page = Number(searchParams.page || "1")

  const data = await getMyPosts(user.id, page)

  return (
    <div className="container mx-auto px-4 py-8">
      
      {/* 作成ボタン */}
      <div className="mb-4">
        <Link 
        href="/dashboard/posts/create" 
        className="px-4 py-2 rounded bg-black text-white hover:bg-gray-800 transition">
          投稿作成
        </Link>
      </div>

      <PostList
        posts={data.posts}
        currentPage={data.pagination.page}
        totalPages={data.pagination.totalPages}
        currentUserId={user.id}
        isLink = {true}
      />
    </div>
  )
}