'use client';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useState } from "react";
import { signIn } from "next-auth/react";

 
export default function LoginForm() {
  const [errorMessage, setErrorMessage] = useState("")

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>){
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const email = formData.get("email")
    const password = formData.get("password")
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false
    })

    if (result?.error){
      setErrorMessage("メールアドレスまたはパスワードが違います")
    } else {
      window.location.href = "/"
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto">
        <CardHeader>
            <CardTitle>ログイン</CardTitle>
        </CardHeader>
        <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="email">メールアドレス</Label>
                    <Input id="email" type="email" name="email" required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="password">パスワード</Label>
                    <Input id="password" type="password" name="password" required />
                </div>
                <Button type="submit" className="w-full">ログイン</Button>
                <div
          className="flex h-8 items-end space-x-1"
        >
          {errorMessage && (
            <div className="text-red-500">
              <p className="text-sm text-red-500">{errorMessage}</p>
            </div>
          )}
        </div>
            </form>
        </CardContent>
    </Card>
  )

}