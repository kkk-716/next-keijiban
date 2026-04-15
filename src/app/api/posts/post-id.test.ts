/**
 * @jest-environment node
 */
import { GET, PUT, DELETE } from "@/app/api/posts/[id]/route"
import { NextRequest } from "next/server"
import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"


jest.mock("@/lib/prisma", () => ({
    prisma: {
        post: {
            findUnique: jest.fn(),
            delete: jest.fn(),
            update: jest.fn()
        },

        user: {
            findUnique: jest.fn()
        }
    }
}))

jest.mock("next-auth", () => ({
    getServerSession: jest.fn()
}))

describe("/api/posts/[id]", () => {
    describe("GET", () => {
        it("投稿詳細を取得できる", async () => {
            const mockPost = {
                id: "1",
                title: "テスト",
                content: "内容",
                author: {id: "user1", name: "test"}
            }

            ;(prisma.post.findUnique as jest.Mock).mockResolvedValue(mockPost)

            const request = new NextRequest("http://localhost/api/posts/1")

            const res = await GET(request, { params: {id: "1"}})

            const data = await res.json()

            expect(res.status).toBe(200)
            expect(data).toEqual(mockPost)
        })
        it("投稿が存在しない場合404を返す", async () => {
            ;(prisma.post.findUnique as jest.Mock).mockResolvedValue(null)
            const request = new NextRequest("http://localhost/api/posts/1")

            const res = await GET(request, { params: {id: "1"}})

            expect(res.status).toBe(404)
        })
        it("投稿の取得に失敗した場合500を返す", async () => {
            ;(prisma.post.findUnique as jest.Mock).mockRejectedValue(new Error())
            const request = new NextRequest("http://localhost/api/posts/1")

            const res = await GET(request, { params: {id: "1"}})

            expect(res.status).toBe(500)
        })
    })

    describe("PUT", () => {
        it("投稿を更新できる", async () => {
            (getServerSession as jest.Mock).mockResolvedValue({
                user: {email: "test@example.com"}
            })

            ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({
                id: "user1"
            })

            ;(prisma.post.findUnique as jest.Mock).mockResolvedValue({
                id: "1",
                authorId: "user1"
            })

            const updatedPost = {
                id: "1",
                title: "更新",
                content: "内容"
            }

            ;(prisma.post.update as jest.Mock).mockResolvedValue(updatedPost)

            const request = new NextRequest("http://localhost/api/posts/1", {
                method: "PUT",
                body: JSON.stringify({
                    title: "更新", content: "内容"
                })
            })

            const res = await PUT(request, {params: {id: "1"}})
            const data = await res.json()

            expect(res.status).toBe(200)
            expect(data).toEqual(updatedPost)
        })

        it("未ログインの場合401を返す", async () => {
            (getServerSession as jest.Mock).mockResolvedValue(null)
            const request = new NextRequest("http://localhost/api/posts/1", {
                method: "PUT",
                body: JSON.stringify({
                    title: "更新", content: "内容"
                })
            })

            const res = await PUT(request, {params: {id: "1"}})
            expect(res.status).toBe(401)
        })

        it("ユーザーが存在しない場合404を返す", async () => {
            (getServerSession as jest.Mock).mockResolvedValue({
                user: {email: "test@example.com"}
            })

            ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(null)
            const request = new NextRequest("http://localhost/api/posts/1", {
                method: "PUT",
                body: JSON.stringify({
                    title: "更新", content: "内容"
                })
            })

            const res = await PUT(request, {params: {id: "1"}})
            expect(res.status).toBe(404)
        })

        it("権限がない場合403を返す", async () => {
            (getServerSession as jest.Mock).mockResolvedValue({
                user: {email: "test@example.com"}
            })

            ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({
                id: "user1"
            })

            ;(prisma.post.findUnique as jest.Mock).mockResolvedValue({
                id: "1",
                authorId: "user2"
            })

            const request = new NextRequest("http://localhost/api/posts/1", {
                method: "PUT",
                body: JSON.stringify({
                    title: "更新", content: "内容"
                })
            })

            const res = await PUT(request, {params: {id: "1"}})
            expect(res.status).toBe(403)
        })

        it("バリデーションエラーの場合400を返す", async () => {
            (getServerSession as jest.Mock).mockResolvedValue({
                user: {email: "test@example.com"}
            })

            ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({
                id: "user1"
            })

            ;(prisma.post.findUnique as jest.Mock).mockResolvedValue({
                id: "1",
                authorId: "user1"
            })

            const updatedPost = {
                id: "1",
                title: "更新",
                content: "内容"
            }

            ;(prisma.post.update as jest.Mock).mockResolvedValue(updatedPost)

            const request = new NextRequest("http://localhost/api/posts/1", {
                method: "PUT",
                body: JSON.stringify({
                    title: "", content: ""
                })
            })

            const res = await PUT(request, {params: {id: "1"}})

            expect(res.status).toBe(400)
        })

        it("予期しないエラーが発生した場合500を返す", async () => {
            (getServerSession as jest.Mock).mockResolvedValue({
                user: {email: "test@example.com"}
            })

            ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({
                id: "user1"
            })

            ;(prisma.post.findUnique as jest.Mock).mockResolvedValue({
                id: "1",
                authorId: "user1"
            })

            ;(prisma.post.update as jest.Mock).mockRejectedValue(new Error())

            const request = new NextRequest("http://localhost/api/posts/1", {
                method: "PUT",
                body: JSON.stringify({
                    title: "更新", content: "内容"
                })
            })

            const res = await PUT(request, {params: {id: "1"}})

            expect(res.status).toBe(500)
        })
    })

    describe("DELETE", () => {
        it("正常に削除する", async () => {
            (prisma.post.delete as jest.Mock).mockResolvedValue({})

            const request = new NextRequest("http://lpcalhost/api/posts/1")
            const res = await DELETE(request, {params: {id: "1"}})
            const data = await res.json()

            expect(res.status).toBe(200)
            expect(data).toEqual({message: "削除成功"})
        })

        it("削除失敗時はメッセージと500を返す", async () => {
            (prisma.post.delete as jest.Mock).mockRejectedValue(new Error())

            const request = new NextRequest("http://lpcalhost/api/posts/1")
            const res = await DELETE(request, {params: {id: "1"}})
            const data = await res.json()

            expect(res.status).toBe(500)
            expect(data).toEqual({message: "削除失敗"})
        })
    })
})
