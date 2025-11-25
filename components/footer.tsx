export function Footer() {
  return (
    <footer className="py-12 px-4 sm:px-6 border-t border-border bg-card">
      <div className="container mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="text-2xl">🍎</div>
              <span className="text-lg font-bold text-card-foreground">프레시프루츠</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              신선함이 살아있는 프리미엄 과일을 제공합니다
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-card-foreground">제품</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">사과</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">딸기</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">망고</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">포도</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-card-foreground">회사</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">회사 소개</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">채용</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">파트너십</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">블로그</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-card-foreground">고객 지원</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">자주 묻는 질문</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">배송 안내</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">반품/교환</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">문의하기</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© 2025 프레시프루츠. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
