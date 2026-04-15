import { Post } from "@prisma/client"
import { PostCard } from "./PostCard"
import { Pagination } from "../ui/pagination"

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


interface PostListProps {
  posts: PostWithAuthor[]
  currentPage: number
  totalPages: number
  currentUserId?: string
  isLink?: boolean
  isLoggedIn?: boolean
}

export function PostList({
  posts,
  currentPage,
  totalPages,
  currentUserId,
  isLink,
  isLoggedIn
}: PostListProps) {
  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          currentUserId={currentUserId}
          isLink={isLink}
          isLoggedIn={isLoggedIn}
        />
      ))}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
      />
    </div>
  )
}
