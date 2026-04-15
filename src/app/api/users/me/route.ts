import { ZodError } from 'zod';
import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { updateUserSchema } from "@/lib/validations"

// ========================
// GET（取得）
// ========================
export async function GET() {
  const session = await getServerSession(authOptions)

  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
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

  return NextResponse.json(user)
}

// ========================
// PUT（更新）
// ========================
export async function PUT(
  req: NextRequest,
) {
  try{
    const session = await getServerSession(authOptions)

  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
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

  const body = await req.json()
  const validatedData = updateUserSchema.parse(body)


  const updatedUser = await prisma.user.update({
    where: { id: user.id },
    data: {
      name: validatedData.name,
    }
  })

  return NextResponse.json(updatedUser)
  } catch(error) {
    if(error instanceof ZodError){
      const message = error.errors[0].message
      console.error(message)
      return NextResponse.json(
        { error: message }, 
        { status: 400 }
      )
    }
    console.error(error)
    return NextResponse.json(
      { error: "プロフィール更新に失敗しました" },
      { status: 500 }
    )
  }
}

// ========================
// DELETE（退会）
// ========================
export async function DELETE() {
  const session = await getServerSession(authOptions)

  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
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


  // 関連データ削除（重要）
  await prisma.post.deleteMany({
    where: { authorId: user.id }
  })

  await prisma.user.delete({
    where: { id: user.id }
  })

  return NextResponse.json({ message: "User deleted" })
}