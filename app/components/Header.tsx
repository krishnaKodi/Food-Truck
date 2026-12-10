"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { ShoppingCart, Menu, X } from "lucide-react"
import { useCart } from "../context/CartContext"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export default function Header() {
  const { cart } = useCart()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="fixed z-50 w-full bg-background/95 shadow-sm backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4">
        <nav aria-label="Main navigation" className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-90">
            <div className="relative h-8 w-8 md:h-10 md:w-10">
              <Image
                src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/images/truck.png`}
                alt=""
                fill
                className="object-contain"
                priority
              />
            </div>
            <span className="text-xl font-bold text-black md:text-2xl">Fast Fusion</span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <Link href="/" className="text-foreground transition-colors hover:text-primary">Home</Link>
            <Link href="/menu" className="text-foreground transition-colors hover:text-primary">Menu</Link>
            <Link href="/contact" className="text-foreground transition-colors hover:text-primary">Catering</Link>
            <Link
              href="/cart"
              aria-label={`Shopping cart, ${totalItems} items`}
              className="inline-flex items-center gap-2 rounded-md border-2 border-primary bg-white px-3 py-2 text-black transition-colors hover:bg-primary"
            >
              <ShoppingCart aria-hidden="true" className="h-4 w-4" />
              <span>Cart ({totalItems})</span>
            </Link>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <Link
              href="/cart"
              aria-label={`Shopping cart, ${totalItems} items`}
              className="inline-flex items-center gap-1 rounded-md border border-primary px-2 py-2 text-black"
            >
              <ShoppingCart aria-hidden="true" className="h-5 w-5" />
              <span className="text-sm">{totalItems}</span>
            </Link>
            <button
              type="button"
              className="rounded-md p-2 text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
            >
              {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </nav>

        {isMenuOpen && (
          <motion.div
            className="pt-4 pb-2 md:hidden"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <nav id="mobile-navigation" aria-label="Mobile navigation" className="flex flex-col gap-4">
              {[
                { href: "/", label: "Home" },
                { href: "/menu", label: "Menu" },
                { href: "/contact", label: "Catering" },
                { href: "/cart", label: `Cart (${totalItems})` },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-2 py-1 text-foreground transition-colors hover:text-primary"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </div>
    </header>
  )
}
