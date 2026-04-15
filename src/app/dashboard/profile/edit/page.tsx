"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

export default function EditProfilePage() {
  const [name, setName] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchUserName = async () => {
      const res = await fetch("/api/users/me")
      const data = await res.json()
      if(!res.ok){
        alert(data.error)
        return
      }
      setName(data.name)
    }
    fetchUserName()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const res = await fetch("/api/users/me", {
      method: "PUT",
      body: JSON.stringify({ name }),
    })
    if(!res.ok){
      const data = await res.json()
        setError(data.error || "")
        setLoading(false)
        return
    }

    router.push("/dashboard/profile")
    router.refresh()
    setLoading(false)
    alert("更新しました")
  }

  return (
    <div className="max-w-md mx-auto mt-10">
      <div className="shadow-md rounded-2xl p-6 space-y-6 border">
        <h1 className="text-xl font-bold text-center">プロフィール編集</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border rounded-md px-3 py-2"
          />

          <button
           type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-800 transition disabled:opacity-50"
            >
            更新
          </button>
          {error && (
            <div className="text-red-500">
              <p className="text-sm text-red-500">{error}</p>
            </div>
          )}
        </form>

        <hr />

        {/* 退会ボタン */}
        <button onClick={async () => {
          if (!confirm("本当に退会しますか？")) return

          await fetch("/api/users/me", {
            method: "DELETE"
          })

          alert("退会しました")
          window.location.href = "/"
        }}
        className="w-full bg-red-600 text-white py-2 rounded-md hover:bg-red-700 transition"
        >
          退会する
        </button>
      </div>
    </div>
  )
}