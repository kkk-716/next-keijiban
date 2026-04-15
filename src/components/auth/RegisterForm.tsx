'use client';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input_temp'
import { Label } from '@/components/ui/label'
import { useState } from "react";
const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000"

export default function RegisterForm() {
    const [errors, setErrors] = useState<Record<string, string[]>>({})

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setErrors({})

    const formData = new FormData(e.currentTarget)

    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
    }

    try {
      const res = await fetch(`${baseUrl}/api/users/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      })

      const result = await res.json()

      if (!res.ok) {
        setErrors(result.errors || {})
        return
      }

      // ✅ 成功時
      alert("登録成功！")
      window.location.href = "/login"

    } catch (error) {
      console.error(error)
      alert("通信エラーが発生しました")
    } 
  }

  return (
    <Card className="w-full max-w-md mx-auto ring-1 ring-gray-300 mt-16">
      <CardHeader>
        <CardTitle>ユーザー登録</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="name">名前</Label>
                <Input id="name" type="name" name="name" required />
                {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name.join(',')}</p>
                )}
            </div>
            <div className="space-y-2">
                <Label htmlFor="email">メールアドレス</Label>
                <Input id="email" type="text" name="email" required />
                {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email.join(',')}</p>
                )}
            </div>
            <div className="space-y-2">
                <Label htmlFor="password">パスワード</Label>
                <Input id="password" type="password" name="password" required />
                {errors.password && (
                    <p className="text-red-500 text-sm mt-1">{errors.password.join(',')}</p>
                )}
            </div>
            <Button 
              type="submit" 
              className="w-full bg-black text-white hover:bg-gray-800 transition"
            >
              登録
            </Button>
        </form>
      </CardContent>
    </Card>
  )
}
