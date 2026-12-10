"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { useCart } from "../context/CartContext"
import { motion } from "framer-motion"

export default function Header() {
  const { cart } = useCart()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="fixed w-full z-50 bg-background/95 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <nav aria-label="Main navigation" className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity" aria-label="Fast Fusion Food Truck home">
            <div className="relative w-8 h-8 md:w-10 md:h-10" aria-hidden="true">
              <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/images/truck.png`} alt="" fill className="object-contain" />
            </div>
            <span className="text-xl md:text-2xl font-bold text-black">Fast Fusion</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-foreground hover:text-accent transition-colors">Home</Link>
            <Link href="/menu" className="text-foreground hover:text-accent transition-colors">Menu and prices</Link>
            <Link href="/contact" className="text-foreground hover:text-accent transition-colors">Catering and contact</Link>
          </div>
          <div className="flex items-center gap-4 md:hidden">
            <button
              type="button"
              className="text-black p-2 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
            >
              {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </nav>
        {isMenuOpen && (
          <motion.div className="md:hidden pt-4 pb-2" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <nav id="mobile-navigation" aria-label="Mobile navigation" className="flex flex-col gap-4">
              <Link href="/" className="text-foreground hover:text-accent transition-colors px-2 py-2" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <Link href="/menu" className="text-foreground hover:text-accent transition-colors px-2 py-2" onClick={() => setIsMenuOpen(false)}>Menu and prices</Link>
              <Link href="/contact" className="text-foreground hover:text-accent transition-colors px-2 py-2" onClick={() => setIsMenuOpen(false)}>Catering and contact</Link>
            </nav>
          </motion.div>
        )}
      </div>
    </header>
  )
}
