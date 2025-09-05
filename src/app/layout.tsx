import "./globals.css"
import type { Metadata } from "next"
import Header from "@/components/layout/Header"

export const metadata: Metadata = {
  title: "Mingru",
  description: "Loja streetwear com estilo e autenticidade",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-background text-foreground">
        <Header />
        {children}
      </body>
    </html>
  )
}
