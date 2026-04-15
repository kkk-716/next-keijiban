/**
 * @jest-environment node
 */
import { NextRequest } from "next/server"
import { GET, POST } from "@/app/api/posts/route"
import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"

// テスト用のモック
jest.mock("@/lib/prisma", () => ({
  prisma: {
    post: {
      findMany: jest.fn(),
      count: jest.fn(),
      create: jest.fn(),
    },
    user: {
      findUnique: jest.fn()
    }
  }
}))

jest.mock("next-auth", () => ({
  getServerSession: jest.fn()
}))

describe("/api/posts", () => {
  describe("GET", () => {
    it("投稿一覧を正常に取得する", async () => {
      const mockPosts = [
        {
          id: "1",
          title: "テスト投稿",
          content: "テスト内容",
          author: { id: "1", name: "テストユーザー" },
          _count: { responses: 0 }
        }
      ]

      ;(prisma.post.findMany as jest.Mock).mockResolvedValue(mockPosts)
      ;(prisma.post.count as jest.Mock).mockResolvedValue(1)

      const request = new NextRequest("http://localhost:3000/api/posts")
      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.posts).toEqual(mockPosts)
      expect(data.pagination.total).toBe(1)
    })
  })
  describe("POST", () =>{
    it("未ログインなら401を返す", async () => {
      (getServerSession as jest.Mock).mockResolvedValue(null)

      const request = new NextRequest("http://localhost/api/posts", {
        method: "POST",
        body: JSON.stringify({title: "a", content: "b"})
      })

      const res = await POST(request)

      expect(res.status).toBe(401)
    })
    
    it("ユーザーが存在しない場合404を返す", async () => {
      (getServerSession as jest.Mock).mockResolvedValue({
        user: {email: "test@example.com"}
      })
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(null)
      const request = new NextRequest("http://localhost/api/posts", {
        method: "POST",
        body: JSON.stringify({title: "a", content: "b"})
      })

      const res = await POST(request)

      expect(res.status).toBe(404)
    })

    it("投稿作成に成功する", async () => {
      (getServerSession as jest.Mock).mockResolvedValue({
        user: {email: "test@example.com"}
      })
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({
        id: "user1"
      })

      const mockPost = {
        id: "post1",
        title: "テスト",
        content: "内容",
        author: { id: "user1", name: "test"}
      }

      ;(prisma.post.create as jest.Mock).mockResolvedValue(mockPost)

      const request = new NextRequest("http://localhost/api/posts", {
        method: "POST",
        body: JSON.stringify({title: "a", content: "b"})
      })

      const res = await POST(request)
      const data = await res.json()

      expect(res.status).toBe(201)
      expect(data).toEqual(mockPost)
    })

    it("バリデーションエラーの場合400を返す", async () => {
      (getServerSession as jest.Mock).mockResolvedValue({
        user: {email: "test@example.com"}
      })
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({
        id: "user1"
      })
      const request = new NextRequest("http://localhost/api/posts", {
        method: "POST",
        body: JSON.stringify({title: "", content: ""})
      })
      const res = await POST(request)
      expect(res.status).toBe(400)
      
    })
  })
})
