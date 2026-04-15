import Link from "next/link"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export default async function ProfilePage() {
    const session = await getServerSession(authOptions)

  if(!session?.user?.email){
    return <div>ログインしてください</div>
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email}
  })

  if(!user){
    return <div>ユーザーが見つかりません</div>
  }

  return (
    <div className="max-w-md mx-auto mt-10">
      <div className="shadow-md rounded-2xl p-6 space-y-4 border">
        <h1 className="text-2xl fond-bold text-center">プロフィール</h1>
        <div className="space-y-2">
          <p className="text-sm text-gray-500">名前</p>
          <p className="text-lg font-medium">{user.name}</p>
          <p className="text-sm text-gray-500">メール</p>
          <p className="text-lg font-medium">{user.email}</p>
        </div>
        <Link 
          href="/dashboard/profile/edit"
          className="block text-center bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition"
        >
          編集する
        </Link>
        
      </div>
    </div>
  )
}