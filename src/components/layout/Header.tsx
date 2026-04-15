"use client"

import Link from "next/link"
import { signOut } from "next-auth/react"

type Props = {
  isLoggedIn: boolean
}

export default function PublicHeader({ isLoggedIn }: Props) {
  const styles: { [key: string]: React.CSSProperties } = {
    header: {
      borderBottom: "1px solid #ccc",
      backgroundColor: "#e5e7eb",
    },
    container: {
      maxWidth: "1024px",
      margin: "0 auto",
      padding: "12px 16px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    menu: {
      display: "flex",
      gap: "12px",
      alignItems: "center",
    },
    button: {
      padding: "6px 12px",
      border: "1px solid #333",
      borderRadius: "4px",
      background: "white",
      cursor: "pointer",
    },
  }

  return (
    <header style={styles.header}>
      <div style={styles.container}>
        
        {/* 左：タイトル */}
        <Link 
        href="/" 
        className="text-xl fond-bold text-gray-700 hover:text-black transition"
        >
          掲示板システム
        </Link>

        {/* 右：メニュー */}
        <div style={styles.menu}>
          {isLoggedIn ? (
            <>
              <Link 
              href="/dashboard" 
              className="px-2 py-1 rounded hover:bg-gray-400 transition"
              >
                ダッシュボード
              </Link>
              <Link 
              href="/dashboard/profile" 
              className="px-2 py-1 rounded hover:bg-gray-400 transition"
              >
                プロフィール
              </Link>
              <button 
              onClick={() => signOut({callbackUrl: "/"})} 
              className="px-4 py-1 rounded bg-red-600 text-white hover:bg-red-700 transition"
              >
                ログアウト
              </button>
            </>
          ) : (
            <>
              <Link 
              href="/login"
              className="px-4 py-1 rounded bg-white text-black hover:bg-gray-100 transition"
              >
                ログイン
              </Link>
              <Link 
                href="/register"
                className="px-4 py-1 rounded bg-black text-white hover:bg-gray-800 transition"
              >
                登録
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}