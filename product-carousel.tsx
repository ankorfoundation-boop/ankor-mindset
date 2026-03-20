"use client"

import { useRef, useState } from "react"
import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface Product {
  id: number
  name: string
  price: string
  image: string
}

const products: Product[] = [
  { id: 1, name: "ANKOR PRO JERSEY", price: "$89.99", image: "/products/jersey.jpg" },
  { id: 2, name: "ANKOR TECH SHORTS", price: "$64.99", image: "/products/shorts.jpg" },
  { id: 3, name: "ANKOR RACING GLOVES", price: "$44.99", image: "/products/gloves.jpg" },
  { id: 4, name: "ANKOR CARBON HELMET", price: "$299.99", image: "/products/helmet.jpg" },
  { id: 5, name: "ANKOR AERO SUIT", price: "$199.99", image: "/products/suit.jpg" },
  { id: 6, name: "ANKOR PERFORMANCE CAP", price: "$34.99", image: "/products/cap.jpg" },
  { id: 7, name: "ANKOR ELITE SOCKS", price: "$24.99", image: "/products/socks.jpg" },
]

interface ProductCardProps {
  product: Product
  index: number
  onBuyClick: (product: Product) => void
}

function ProductCard({ product, index, onBuyClick }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="flex-shrink-0 w-64 md:w-72 group"
    >
      <div className="relative overflow-hidden rounded-lg border border-foreground/20 bg-secondary/30 backdrop-blur-sm transition-all duration-300 group-hover:border-foreground/40">
        {/* Product Image */}
        <div className="relative h-48 md:h-56 bg-gradient-to-br from-secondary/50 to-muted/50 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10" />
          <span className="text-muted-foreground/50 text-sm tracking-wider">PRODUCT IMAGE</span>
        </div>
        
        {/* Product Info */}
        <div className="p-4 space-y-3">
          <h3 className="text-sm font-medium tracking-[0.1em] text-foreground line-clamp-1">
            {product.name}
          </h3>
          <p className="text-lg font-bold text-foreground">{product.price}</p>
          
          <motion.button
            onClick={() => onBuyClick(product)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-2.5 px-4 bg-foreground text-background text-xs font-medium tracking-[0.2em] rounded transition-all hover:bg-foreground/90"
          >
            COMPRAR
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

interface PaymentOverlayProps {
  product: Product | null
  onClose: () => void
}

function PaymentOverlay({ product, onClose }: PaymentOverlayProps) {
  if (!product) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md p-8 bg-secondary/50 border border-foreground/20 rounded-lg backdrop-blur-sm"
      >
        <h3 className="text-xl font-bold tracking-[0.1em] text-foreground mb-2">
          {product.name}
        </h3>
        <p className="text-2xl font-bold text-foreground mb-6">{product.price}</p>
        
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground tracking-wide">
            Pago seguro procesado por nuestro sistema encriptado.
          </p>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3 bg-foreground text-background font-medium tracking-[0.15em] rounded transition-all"
          >
            PROCEDER AL PAGO
          </motion.button>
          
          <button
            onClick={onClose}
            className="w-full py-2 text-sm text-muted-foreground tracking-wide hover:text-foreground transition-colors"
          >
            Cancelar
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function ProductCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 300
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  return (
    <>
      <div className="relative w-full">
        {/* Scroll Buttons */}
        <motion.button
          onClick={() => scroll("left")}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-background/80 border border-foreground/20 rounded-full backdrop-blur-sm hover:border-foreground/40 transition-all hidden md:flex"
        >
          <ChevronLeft className="w-5 h-5" />
        </motion.button>
        
        <motion.button
          onClick={() => scroll("right")}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-background/80 border border-foreground/20 rounded-full backdrop-blur-sm hover:border-foreground/40 transition-all hidden md:flex"
        >
          <ChevronRight className="w-5 h-5" />
        </motion.button>

        {/* Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide px-4 md:px-10 py-4 scroll-smooth"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              onBuyClick={setSelectedProduct}
            />
          ))}
        </div>
      </div>

      {/* Payment Overlay */}
      {selectedProduct && (
        <PaymentOverlay product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </>
  )
}
