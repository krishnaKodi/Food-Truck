import "./globals.css"
import { Noto_Sans } from "next/font/google"
import Header from "./components/Header"
import Footer from "./components/Footer"
import { CartProvider } from "./context/CartContext"
import { cn } from "@/lib/utils"
import type React from "react"

const notoSans = Noto_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
})

export const metadata = {
  title: "Fast Fusion Food Truck | South Indian Street Food in Long Beach",
  description: "Explore dosa, parotta, kothu parotta, South Indian curries and street-food favorites at Fast Fusion Food Truck in Long Beach, California. Ask about catering.",
  keywords: "Fast Fusion Food Truck, South Indian food Long Beach, dosa, parotta, kothu parotta, goat curry, Indian street food, catering Long Beach",
  openGraph: {
    siteName: "Fast Fusion Food Truck",
    title: "Fast Fusion Food Truck | South Indian Street Food in Long Beach",
    description: "Explore dosa, parotta, kothu parotta, South Indian curries and street-food favorites at Fast Fusion Food Truck in Long Beach, California. Ask about catering.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fast Fusion Food Truck | South Indian Street Food in Long Beach",
    description: "Explore dosa, parotta, kothu parotta, South Indian curries and street-food favorites at Fast Fusion Food Truck in Long Beach, California. Ask about catering.",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={cn(notoSans.className, "min-h-screen bg-background text-foreground antialiased")}><a href="#main-content" className="skip-link">Skip to main content</a>
        <CartProvider>
          <Header />
          <main id="main-content" tabIndex={-1}>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  )
}