"use client"

import { useEffect } from "react"
import { useCart } from "../context/CartContext"
import { Button } from "@/components/ui/button"
import { Trash2, Minus, Plus } from "lucide-react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"

export default function Cart() {
  const { cart, removeFromCart, clearCart, updateQuantity } = useCart()
  const router = useRouter()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handleQuantityChange = (itemId: number, newQuantity: number) => {
    if (newQuantity < 1) {
      removeFromCart(itemId)
      return
    }
    updateQuantity(itemId, newQuantity)
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-background pt-24 pb-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-6 text-3xl font-bold text-black">Your Cart</h1>
          <p className="text-gray-700">Your cart is empty.</p>
          <Button
            className="mt-8 bg-primary text-black hover:bg-accent"
            onClick={() => router.push("/menu")}
          >
            Browse Menu
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-12">
      <div className="container mx-auto px-4">
        <h1 className="mb-6 text-3xl font-bold text-black">Your Cart</h1>
        <div className="space-y-4">
          {cart.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col items-start justify-between gap-4 rounded-lg bg-white p-4 shadow-sm sm:flex-row sm:items-center"
            >
              <div className="flex-grow">
                <h2 className="font-bold text-black">{item.name}</h2>
                <p className="text-lg text-primary">${(item.price * item.quantity).toFixed(2)}</p>
              </div>

              <div className="flex w-full items-center gap-4 sm:w-auto">
                <div className="flex items-center rounded-lg bg-muted p-1" role="group" aria-label={`Quantity controls for ${item.name}`}>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 shrink-0 hover:bg-primary/20"
                    aria-label={`Decrease quantity of ${item.name}`}
                    onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                  >
                    <Minus aria-hidden="true" className="h-4 w-4" />
                  </Button>
                  <span className="w-12 text-center font-medium" aria-live="polite">{item.quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 shrink-0 hover:bg-primary/20"
                    aria-label={`Increase quantity of ${item.name}`}
                    onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                  >
                    <Plus aria-hidden="true" className="h-4 w-4" />
                  </Button>
                </div>

                <Button
                  variant="destructive"
                  size="icon"
                  className="shrink-0"
                  aria-label={`Remove ${item.name} from cart`}
                  onClick={() => removeFromCart(item.id)}
                >
                  <Trash2 aria-hidden="true" className="h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div layout className="mt-8 space-y-4 rounded-lg bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-gray-700">Subtotal</span>
            <span className="font-medium text-black">${total.toFixed(2)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-700">Delivery Fee</span>
            <span className="font-medium text-black">Not available in this demo</span>
          </div>
          <div className="border-t pt-4">
            <div className="flex items-center justify-between">
              <span className="text-lg font-bold text-black">Estimated total</span>
              <span className="text-2xl font-bold text-black">${total.toFixed(2)}</span>
            </div>
          </div>
          <div className="rounded-md border border-amber-700 bg-amber-50 p-4 text-sm text-amber-950" role="status">
            This is a portfolio demonstration. Checkout and payment processing are not connected, and no order will be placed.
          </div>
          <div className="flex flex-col gap-4 pt-2 sm:flex-row">
            <Button size="lg" disabled className="w-full cursor-not-allowed sm:w-auto">
              Checkout unavailable in demo
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={clearCart}
              className="w-full border-primary text-primary transition-colors hover:bg-primary hover:text-black sm:w-auto"
            >
              Clear Cart
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
