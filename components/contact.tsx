import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-24 px-4 sm:px-6 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12 sm:mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            문의하기
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            궁금하신 점이 있으시면 언제든지 연락주세요
          </p>
        </div>

        <form className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium text-foreground">
                이름
              </label>
              <Input 
                id="name" 
                placeholder="홍길동" 
                className="h-12"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-foreground">
                이메일
              </label>
              <Input 
                id="email" 
                type="email" 
                placeholder="example@email.com" 
                className="h-12"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label htmlFor="phone" className="text-sm font-medium text-foreground">
              전화번호
            </label>
            <Input 
              id="phone" 
              type="tel" 
              placeholder="010-1234-5678" 
              className="h-12"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-medium text-foreground">
              문의 내용
            </label>
            <Textarea 
              id="message" 
              placeholder="문의하실 내용을 입력해주세요" 
              className="min-h-[150px] resize-none"
            />
          </div>

          <Button type="submit" size="lg" className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-12">
            문의 보내기
          </Button>
        </form>
      </div>
    </section>
  )
}
