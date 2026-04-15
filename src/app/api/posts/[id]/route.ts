import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { postSchema } from "@/lib/validations"
import { z } from "zod"

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const post = await prisma.post.findUnique({
      where: {
        id: params.id,
        isDeleted: false,
        author: {
            isDeleted: false
        }
     },
      include: {
        author: {
          select: { id: true, name: true }
        },
        responses: {
          include: {
            author: true,
          },
          orderBy: {
            createdAt: "asc",
          },
        },
        _count: {
          select: { responses: true }
        }
      }
    })

    if (!post) {
      return NextResponse.json(
        { error: "投稿が見つかりません" },
        { status: 404 }
      )
    }

    return NextResponse.json(post)
  } catch (error) {
    console.error(error)
    return NextResponse.json(
      { error: "投稿の取得に失敗しました" },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const origin = request.headers.get("origin")
    if (origin !== process.env.NEXT_PUBLIC_BASE_URL) {
      console.log("origin:", origin)
      console.log("BASE_URL:", process.env.NEXT_PUBLIC_BASE_URL)
      return NextResponse.json({ message: "不正なリクエストです" }, { status: 403 })
    }

    const session = await getServerSession(authOptions)

    if (!session?.user?.email) {
      return NextResponse.json(
        { error: "認証が必要です" },
        { status: 401 }
      )
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email }
    })

    if (!user) {
      return NextResponse.json(
        { error: "ユーザーが見つかりません" },
        { status: 404 }
      )
    }

    const post = await prisma.post.findUnique({
      where: { id: params.id }
    })

    if (!post || post.authorId !== user.id) {
      return NextResponse.json(
        { error: "権限がありません" },
        { status: 403 }
      )
    }

    const body = await request.json()

    const validatedData = postSchema.parse(body)

    const updated = await prisma.post.update({
      where: { id: params.id },
      data: validatedData
    })

    return NextResponse.json(updated)
  } catch (error) {
    if (error instanceof z.ZodError){
        return NextResponse.json(
            { error: "バリデーションエラー", issues: error.issues},
            { status: 400}
        )
    }
    return NextResponse.json(
      { error: "更新に失敗しました" },
      { status: 500 }
    )
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const origin = req.headers.get("origin")
    if (origin !== process.env.NEXT_PUBLIC_BASE_URL) {
      return NextResponse.json({ message: "不正なリクエストです" }, { status: 403 })
    }

    await prisma.post.delete({
      where: {
        id: params.id,
      },
    })

    return NextResponse.json({ message: "削除成功" })
  } catch (error) {
    console.error(error)
    return NextResponse.json(
      { message: "削除失敗" },
      { status: 500 }
    )
  }
}

