import { Leaf, Heart, Truck } from 'lucide-react'

const values = [
  {
    icon: Leaf,
    title: "친환경 재배",
    description: "화학 비료를 최소화하고 자연 친화적인 방법으로 재배합니다"
  },
  {
    icon: Heart,
    title: "품질 보증",
    description: "엄격한 품질 관리를 통해 최상의 신선도를 보장합니다"
  },
  {
    icon: Truck,
    title: "신속한 배송",
    description: "수확 후 24시간 이내 신선하게 배송해드립니다"
  }
]

export function Values() {
  return (
    <section id="values" className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="container mx-auto">
        <div className="text-center mb-12 sm:mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            우리의 약속
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            고객님께 최고의 가치를 제공합니다
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12">
          {values.map((value, index) => (
            <div key={index} className="text-center space-y-4 group">
              <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <value.icon className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground">{value.title}</h3>
              <p className="text-muted-foreground leading-relaxed max-w-xs mx-auto">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
