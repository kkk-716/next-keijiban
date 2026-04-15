import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { responseSchema } from "@/lib/validations"
import { ZodError } from "zod"

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.email) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    })

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      )
    }

    const body = await req.json()
    const { content, postId } = body
    const validatedContent = responseSchema.parse({content: content})

    const response = await prisma.response.create({
      data: {
        content: validatedContent.content,
        postId,
        authorId: user.id,
      },
    })

    return NextResponse.json(response)
  } catch (error) {
    if (error instanceof ZodError) {
      const message = error.errors[0].message
      console.error(message)
      return NextResponse.json(
        { error: message }, 
        { status: 400 }
      )
    }
    console.error(error)
    return NextResponse.json(
      { error: "レスの作成に失敗しました" },
      { status: 500 }
    )
  }
}

