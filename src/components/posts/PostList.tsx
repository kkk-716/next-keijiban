// components/posts/PostList.tsx
import { Post, User } from "@prisma/client"
import { PostCard } from "./PostCard"

interface PostWithAuthor extends Post {
  author: User
  _count: {
    responses: number
  }
}

interface PostListProps {
  posts: PostWithAuthor[]
  currentPage: number
  totalPages: number
  currentUserId?: string
}

export function PostList({
  posts,
  currentPage,
  totalPages,
}: PostListProps) {
  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
        />
      ))}
    </div>
  )
}
