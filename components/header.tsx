import { Menu } from 'lucide-react'
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <div className="flex items-center gap-2">
            <div className="text-2xl sm:text-3xl font-bold text-primary">🍎</div>
            <span className="text-lg sm:text-xl font-bold text-foreground">프레시프루츠</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#products" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              제품
            </a>
            <a href="#values" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              우리의 가치
            </a>
            <a href="#contact" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              문의하기
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <Button className="hidden sm:inline-flex bg-primary text-primary-foreground hover:bg-primary/90">
              주문하기
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
