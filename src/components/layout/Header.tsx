"use client"

import Link from "next/link"
import { Search, User, ShoppingCart } from "lucide-react"

export default function Header() {
  return (
    <header className="bg-primary sticky top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <img
            src="/logo.png"
            alt="Mingru"
            className="h-10 w-auto"
          />
          <span className="text-xl font-bold text-foreground">Mingru</span>
        </Link>

        {/* Search bar */}
        <div className="flex-1 px-6">
          <div className="flex items-center rounded-full bg-foreground px-4 py-2 max-w-lg mx-auto">
            <input
              type="text"
              placeholder="Procure seu look aqui"
              className="w-full bg-transparent text-sm text-background placeholder:text-background focus:outline-none"
            />
            <Search className="h-4 w-4 text-background" />
          </div>
        </div>

        {/* User & Cart */}
        <div className="flex items-center gap-6 text-foreground">
          <Link href="/login" className="flex items-center gap-1 hover:text-background transition-colors">
            <User className="h-4 w-4" />
            <span>Entrar</span>
          </Link>
          <Link href="/carrinho" className="flex items-center gap-1 hover:text-background transition-colors">
            <ShoppingCart className="h-4 w-4" />
            <span>Carrinho</span>
          </Link>
        </div>
      </div>
    </header>
  )
}
