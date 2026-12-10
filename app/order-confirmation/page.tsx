import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function OrderConfirmation() {
  return (
    <div className="min-h-screen bg-background pt-24 pb-12">
      <div className="container mx-auto px-4 text-center">
        <h1 className="mb-6 text-3xl font-bold text-black">Demo order confirmation</h1>
        <p className="mb-4 text-xl text-gray-800">
          This is a portfolio demonstration. No order has been submitted or placed.
        </p>
        <p className="mb-8 text-gray-700">
          Online ordering and payment processing are not connected.
        </p>
        <Link href="/menu">
          <Button size="lg" className="bg-primary text-black transition-colors hover:bg-accent">
            Return to Menu
          </Button>
        </Link>
      </div>
    </div>
  )
}
