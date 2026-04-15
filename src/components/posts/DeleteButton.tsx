"use client"

import { useRouter } from "next/navigation"

export default function DeleteButton({ id }: { id: string }) {
  const router = useRouter()

  const handleDelete = async () => {
    const confirmDelete = confirm("本当に削除しますか？")
    if (!confirmDelete) return

    const res = await fetch(`/api/posts/${id}`, {
      method: "DELETE",
    })

    if (res.ok) {
      alert("削除しました")
      router.push("/dashboard") // 一覧へ戻る
      router.refresh()
    } else {
      alert("削除に失敗しました")
    }
  }

  return (
    <button
      onClick={handleDelete}
      className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
    >
      削除する
    </button>
  )
}