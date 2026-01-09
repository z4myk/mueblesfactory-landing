import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Carlos M.",
    role: "Herrero en Buenos Aires",
    text: "En 3 meses recuperé mi inversión y ahora fabrico para stock. Ya no dependo de que me llamen clientes, yo produzco lo que sé que se vende.",
    rating: 5,
  },
  {
    name: "Roberto S.",
    role: "Carpintero independiente",
    text: "Los planos son súper detallados. Me ahorro horas de diseño y puedo concentrarme en fabricar. Mis ingresos subieron un 60%.",
    rating: 5,
  },
  {
    name: "Miguel A.",
    role: "Taller de herrería",
    text: "Empecé sin experiencia en muebles industriales. Con estos planos pude fabricar piezas increíbles que vendo rápido en redes sociales.",
    rating: 5,
  },
]

export function ProofSection() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
              <p className="text-sm font-semibold text-primary">TESTIMONIOS REALES</p>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">
              Más de 847 profesionales ya están fabricando
            </h2>
            <p className="text-xl text-muted-foreground">Y transformando sus talleres en negocios rentables</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 hover:shadow-xl transition-all duration-300">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground mb-6 leading-relaxed italic">"{testimonial.text}"</p>
                <div className="border-t pt-4">
                  <p className="font-bold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </Card>
            ))}
          </div>

      <div className="mt-16 w-full flex justify-center">
  <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 bg-card p-6 md:p-8 rounded-2xl shadow-lg">
    
    <div className="text-center">
      <p className="text-3xl md:text-4xl font-bold text-primary">847+</p>
      <p className="text-sm text-muted-foreground">Clientes activos</p>
    </div>

    <div className="hidden md:block w-px h-12 bg-border" />
    <div className="block md:hidden w-full h-px bg-border" />

    <div className="text-center">
      <p className="text-3xl md:text-4xl font-bold text-primary">4.9/5</p>
      <p className="text-sm text-muted-foreground">Calificación promedio</p>
    </div>

    <div className="hidden md:block w-px h-12 bg-border" />
    <div className="block md:hidden w-full h-px bg-border" />

    <div className="text-center">
      <p className="text-3xl md:text-4xl font-bold text-primary">98%</p>
      <p className="text-sm text-muted-foreground">Tasa de satisfacción</p>
    </div>

  </div>
</div>


        </div>
      </div>
    </section>
  )
}
