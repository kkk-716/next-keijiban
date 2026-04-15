import PublicHeader from "@/components/layout/Header";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import './globals.css'



export default async function PublicRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getServerSession(authOptions)
  return (
    <html lang="ja">
      <body>
        <PublicHeader isLoggedIn={!!session} />
        {children}
      </body>
    </html>
  );
}

