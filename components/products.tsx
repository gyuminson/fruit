import Link from "next/link"

import { products } from "@/data/products"
import { Card } from "@/components/ui/card"

export function Products() {
  return (
    <section id="products" className="py-16 sm:py-24 px-4 sm:px-6 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-12 sm:mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            신선한 제철 과일
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            엄선된 최고급 과일만을 제공합니다
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {products.map((product) => (
            <Link
              key={product.slug}
              href={`/buy/${product.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${product.name} 구매 페이지로 이동`}
              className="block"
            >
              <Card className="overflow-hidden group cursor-pointer hover:shadow-xl transition-all duration-300 border-0 bg-card">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="text-xl font-bold text-card-foreground">{product.name}</h3>
                  <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                  <p className="text-sm font-medium text-primary">
                    구매 페이지 새 창으로 열기 →
                  </p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
