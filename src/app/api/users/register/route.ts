import { NextRequest, NextResponse } from "next/server"
import { registerSchema } from "@/validations/user"
import { prisma } from "@/lib/prisma"
import bcryptjs from "bcryptjs"
import { ZodError } from "zod"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    const validationResult = registerSchema.safeParse(body)

    if (!validationResult.success) {
      const { fieldErrors, formErrors } = validationResult.error.flatten()

      if (formErrors.length > 0) {
        return NextResponse.json(
          {
            success: false,
            errors: { ...fieldErrors, confirmPassword: formErrors },
          },
          { status: 400 }
        )
      }

      return NextResponse.json(
        { success: false, errors: fieldErrors },
        { status: 400 }
      )
    }

    const existingUser = await prisma.user.findUnique({
      where: { email: body.email },
    })

    if (existingUser) {
      return NextResponse.json(
        {
          success: false,
          errors: { email: ["このメールアドレスはすでに登録されています。"] },
        },
        { status: 400 }
      )
    }

    const hashedPassword = await bcryptjs.hash(body.password, 12)

    await prisma.user.create({
      data: {
        name: body.name,
        email: body.email,
        password: hashedPassword,
      },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { success: false, errors: { general: ["登録に失敗しました"] } },
      { status: 500 }
    )
  }
}