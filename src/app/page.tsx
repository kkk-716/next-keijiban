import { PostList } from "@/components/posts/PostList"
import { authOptions } from "@/lib/auth"
import { getServerSession } from "next-auth"

const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000"

async function getPosts(page: number) {
  const res = await fetch(`${baseUrl}/api/posts?page=${page}`, {
    cache: "no-store",
  })
  const data = await res.json()
  if (!res.ok){
    throw new Error(data.error)
  }

  return data
}

export default async function PostsPage({
  
  searchParams,
}: {
  searchParams: { page?: string }
}) {
  const page = Number(searchParams.page || "1")
  const session = await getServerSession(authOptions)
  let data
  try{
    data = await getPosts(page)
  } catch(error: any){
    console.error(error)
    return(
      <div className="textcenter text-red-500 mt-10">
        {error.message}
      </div>
    )
  }
  

  return (
    <div className="container mx-auto px-4 py-8">
      <PostList
        posts={data.posts}
        currentPage={data.pagination.page}
        totalPages={data.pagination.totalPages}
        isLink = {false}
        isLoggedIn={!!session}
      />
    </div>
  )
}