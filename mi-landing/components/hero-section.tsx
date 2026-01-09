"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-secondary text-secondary-foreground overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Hook emocional fuerte */}
          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
            <p className="text-sm font-semibold text-primary">✅ Acceso inmediato • Garantía Incluida ✅ </p>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-balance leading-tight">
            Ganá entre 300mil a 500mil por semana
          </h1>

          <p className="text-xl md:text-2xl text-secondary-foreground/80 text-balance max-w-3xl mx-auto leading-relaxed">
            Aprendé cómo fabricar y vender muebles industriales de alta demanda desde tu taller en casa,
            <span className="text-primary font-semibold"> sin necesidad de diseñar desde cero</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
            <a
              href="https://j508c2-x1.myshopify.com/checkouts/cn/hWN7LPkIIHPYKMIhPpLX9qaH/es-ar?_r=AQAB5LkbwOzHpkWHfdyIDOG3Lj6V859P1AAK63XLKiXBsw4"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                className="text-lg px-8 py-6 h-auto bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-xl"
              >
                QUIERO COMENZAR AHORA
              </Button>
            </a>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 h-auto border-secondary-foreground/20 hover:bg-secondary-foreground/5 bg-transparent"
              onClick={() => document.getElementById("solucion")?.scrollIntoView({ behavior: "smooth" })}
            >
              Ver cómo funciona
            </Button>
          </div>

          <div className="pt-12 flex flex-col items-center gap-2">
            <p className="text-sm text-secondary-foreground/60">
              Más de 847 carpinteros y herreros ya están fabricando
            </p>
            <ArrowDown className="w-6 h-6 text-primary animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  )
}
