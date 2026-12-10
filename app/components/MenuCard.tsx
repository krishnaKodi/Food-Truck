"use client"

import { useState, useRef } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { useCart } from "../context/CartContext"
import { ChevronDown, ChevronUp } from "lucide-react"

type CustomizableOption = {
  id: number
  name: string
  price: number
}

type MenuItem = {
  id: number
  name: string
  price: number
  description: string
  image: string
  category: string
  spicyLevel: number
  options?: CustomizableOption[]
}

type MenuCardProps = {
  item: MenuItem
  customizable?: boolean
}

export function MenuCard({ item, customizable = false }: MenuCardProps) {
  const { addToCart } = useCart()
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [isOptionsOpen, setIsOptionsOpen] = useState(false)
  const [selectedOption, setSelectedOption] = useState<CustomizableOption | null>(
    item.options && item.options.length > 0 ? item.options[0] : null,
  )
  const cardRef = useRef<HTMLDivElement>(null)

  const handleAddToCart = () => {
    if (customizable && selectedOption) {
      addToCart({
        id: item.id * 100 + selectedOption.id,
        name: `${item.name} (${selectedOption.name})`,
        price: selectedOption.price,
      })
    } else {
      addToCart({ id: item.id, name: item.name, price: item.price })
    }

    setShowConfirmation(true)
    window.setTimeout(() => setShowConfirmation(false), 1800)
  }

  const selectOption = (option: CustomizableOption) => {
    setSelectedOption(option)
    setIsOptionsOpen(false)
  }

  return (
    <motion.div
      ref={cardRef}
      className="relative flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-md"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <div className="relative h-0 pb-[70%]">
        <motion.div
          className="absolute inset-0"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Image
            src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${item.image || "/placeholder.svg"}`}
            alt={`Representative food photograph for ${item.name}`}
            fill
            className="transform object-cover transition-transform duration-300 hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </motion.div>

        <div
          className={`absolute top-2 left-2 z-10 rounded-full px-3 py-1 text-sm font-semibold shadow-md ${
            item.category === "Veg" ? "bg-green-700 text-white" : "bg-red-700 text-white"
          }`}
        >
          {item.category}
        </div>
        <div className="absolute top-2 right-2 z-10 rounded bg-white/95 px-2 py-1 text-xs font-semibold text-gray-950">
          Spice: {item.spicyLevel === 0 ? "No chili" : item.spicyLevel === 1 ? "Mild" : item.spicyLevel === 2 ? "Medium" : "Hot"} ({item.spicyLevel}/3)
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 flex items-start justify-between gap-3">
          <h3 className="text-xl font-bold text-black">{item.name}</h3>
          <span className="text-xl font-bold text-accent">
            ${customizable && selectedOption ? selectedOption.price.toFixed(2) : item.price.toFixed(2)}
          </span>
        </div>
        <p className="mb-4 flex-1 text-sm text-gray-700">{item.description}</p>

        {customizable && item.options && item.options.length > 0 && (
          <div className="mb-4">
            <button
              type="button"
              className="flex w-full items-center justify-between rounded-md border border-gray-400 p-3 text-left text-gray-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              onClick={() => setIsOptionsOpen((open) => !open)}
              aria-expanded={isOptionsOpen}
            >
              <span>{selectedOption?.name || "Select option"}</span>
              {isOptionsOpen ? <ChevronUp aria-hidden="true" size={20} /> : <ChevronDown aria-hidden="true" size={20} />}
            </button>

            <AnimatePresence>
              {isOptionsOpen && (
                <motion.div
                  className="overflow-hidden rounded-b-md border border-t-0 border-gray-300"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {item.options.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      className={`flex w-full items-center justify-between p-3 text-left text-gray-950 hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset ${
                        selectedOption?.id === option.id ? "bg-primary/20" : ""
                      }`}
                      onClick={() => selectOption(option)}
                      aria-pressed={selectedOption?.id === option.id}
                    >
                      <span>{option.name}</span>
                      <span>${option.price.toFixed(2)}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        <Button
          type="button"
          onClick={handleAddToCart}
          disabled={customizable && (!item.options || item.options.length > 0 && !selectedOption)}
          className="mt-auto w-full bg-primary text-black transition-colors duration-200 hover:bg-accent"
          size="sm"
        >
          Add to Cart
        </Button>
      </div>

      <AnimatePresence>
        {showConfirmation && (
          <motion.div
            role="status"
            aria-live="polite"
            className="pointer-events-none absolute inset-x-4 bottom-4 z-50 rounded-lg bg-gray-950 px-4 py-3 text-center font-semibold text-white shadow-lg"
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 12, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            Added {item.name} to your cart.
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
