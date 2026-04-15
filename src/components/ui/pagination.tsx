"use client"

import { useRouter } from "next/navigation"

type Props = {
  currentPage: number
  totalPages: number
}

export function Pagination({ currentPage, totalPages }: Props) {
  const router = useRouter()

  return (
    <div style={{ display: "flex", gap: "8px", justifyContent: "center", marginTop: "20px" }}>
      
      {/* 前へ */}
      <button
        onClick={() => router.push(`?page=${currentPage - 1}`)}
        disabled={currentPage === 1}
      >
        前へ
      </button>

      {/* ページ番号 */}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          onClick={() => router.push(`?page=${page}`)}
          style={{
            fontWeight: page === currentPage ? "bold" : "normal"
          }}
        >
          {page}
        </button>
      ))}

      {/* 次へ */}
      <button
        onClick={() => router.push(`?page=${currentPage + 1}`)}
        disabled={currentPage === totalPages}
      >
        次へ
      </button>

    </div>
  )
}