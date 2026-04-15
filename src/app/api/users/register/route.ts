import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { registerSchema } from "@/lib/validations"
import { ZodError } from "zod"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    // ✅ Zodでバリデーション
    const parsed = registerSchema.parse(body)

    const { name, email, password } = parsed

    // 既存ユーザー確認
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      return NextResponse.json(
        { errors: { email: ["このメールは既に使用されています"] } },
        { status: 400 }
      )
    }

    // パスワードハッシュ
    const hashedPassword = await bcrypt.hash(password, 10)

    // ユーザー作成
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    })

    return NextResponse.json({ user })

  } catch (error) {
    // ✅ Zodエラー処理
    if (error instanceof ZodError) {
      const errors: Record<string, string[]> = {}
      error.errors.forEach((err) => {
        const field = err.path[0] as string
        if (!errors[field]) errors[field] = []
        errors[field].push(err.message)
      })
      
      return NextResponse.json({ errors }, { status: 400 })
    }

    console.error(error)

    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    )
  }
}