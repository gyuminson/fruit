import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { getProductBySlug, products } from "@/data/products"

type PurchasePageParams = Promise<{
  slug: string
}>

type PurchasePageProps = {
  params: PurchasePageParams
}

const storeThemes: Record<
  string,
  {
    badge: string
    accent: string
    description: string
  }
> = {
  "네이버 쇼핑": {
    badge: "bg-[#03C75A] text-white",
    accent: "text-[#03C75A]",
    description: "네이버페이 포인트 적립 및 리뷰 혜택"
  },
  쿠팡: {
    badge: "bg-[#0074E9] text-white",
    accent: "text-[#0074E9]",
    description: "로켓배송 & 새벽도착 가능 지역 확인"
  },
  마켓컬리: {
    badge: "bg-[#5F0080] text-white",
    accent: "text-[#5F0080]",
    description: "샛별배송 / 특가 프로모션 진행 중"
  },
  SSG: {
    badge: "bg-black text-white",
    accent: "text-black",
    description: "신세계포인트 적립 및 제휴카드 할인"
  },
  롯데온: {
    badge: "bg-[#E2231A] text-white",
    accent: "text-[#E2231A]",
    description: "롯데카드 청구할인 & 적립금 지급"
  },
  이마트몰: {
    badge: "bg-[#FFC300] text-black",
    accent: "text-[#FFC300]",
    description: "쓱-배송 & 매장 픽업 선택 가능"
  },
  Default: {
    badge: "bg-secondary text-secondary-foreground",
    accent: "text-primary",
    description: "신선도 보장 & 무료 반품"
  }
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }))
}

export async function generateMetadata({ params }: PurchasePageProps): Promise<Metadata> {
  const { slug } = await params
  const product = getProductBySlug(slug)

  if (!product) {
    return {
      title: "상품을 찾을 수 없습니다",
      description: "요청하신 상품 정보를 확인할 수 없습니다."
    }
  }

  return {
    title: `${product.name} 구매하기`,
    description: product.description,
    openGraph: {
      title: `${product.name} - 프리미엄 과일`,
      description: product.highlight,
      images: [
        {
          url: product.image,
          width: 1200,
          height: 800
        }
      ]
    }
  }
}

export default async function PurchasePage({ params }: PurchasePageProps) {
  const { slug } = await params
  const product = getProductBySlug(slug)

  if (!product) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="bg-gradient-to-b from-primary/10 via-background to-background">
        <div className="container mx-auto px-4 py-16 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.95fr] items-start">
            <div className="space-y-8">
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-widest text-primary">Fresh Market</p>
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
                  {product.name} 구매하기
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {product.highlight}
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="rounded-full border border-primary/20 text-primary">
                    100% 산지 직송
                  </Badge>
                  <Badge variant="secondary" className="rounded-full border border-primary/20 text-primary">
                    저온 콜드체인
                  </Badge>
                  <Badge variant="secondary" className="rounded-full border border-primary/20 text-primary">
                    신선도 보장
                  </Badge>
                </div>
              </div>

              <Card className="overflow-hidden border border-border/50">
                <div className="relative aspect-[4/3] bg-muted">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                    priority
                  />
                </div>
              </Card>

              <Card className="p-6 sm:p-8 space-y-6 bg-muted/40">
                <div>
                  <p className="text-sm text-muted-foreground">가격</p>
                  <p className="text-3xl font-semibold mt-1">{product.price}</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <InfoItem label="구성" value={product.weight} />
                  <InfoItem label="원산지" value={product.origin} />
                  <InfoItem label="재고 상태" value={product.stockStatus} />
                  <InfoItem label="배송 안내" value={product.shippingInfo} />
                </div>
              </Card>

              <div className="grid gap-6 lg:grid-cols-2">
                <Card className="p-6 space-y-4">
                  <SectionTitle title="테이스팅 노트" />
                  <ul className="space-y-2">
                    {product.tastingNotes.map((note) => (
                      <li key={note} className="flex items-start gap-2 text-muted-foreground">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </Card>

                <Card className="p-6 space-y-4">
                  <SectionTitle title="주요 효능" />
                  <ul className="space-y-2">
                    {product.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2 text-muted-foreground">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            </div>

            <Card className="p-6 sm:p-8 space-y-8 sticky top-6 border-2 border-primary/20 shadow-lg shadow-primary/10">
              <div className="space-y-3">
                <h2 className="text-2xl font-semibold">바로 구매하기</h2>
                <p className="text-muted-foreground">
                  믿을 수 있는 파트너 스토어에서 동일한 상품을 새 창으로 확인하고 구매할 수 있습니다.
                </p>
                <Separator />
              </div>

              <div className="space-y-4">
                {product.purchaseLinks.map((link) => {
                  const theme = storeThemes[link.label] ?? storeThemes.Default
                  return (
                    <div key={link.label} className="rounded-2xl border border-border/60 p-4 space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className={`text-sm font-semibold ${theme.accent}`}>{link.label}</p>
                          <p className="text-sm text-muted-foreground">{theme.description}</p>
                        </div>
                        <Badge className={`${theme.badge} rounded-full px-3 py-1 text-xs font-semibold`}>
                          공식 파트너
                        </Badge>
                      </div>
                      <Button asChild size="lg" className="w-full justify-between">
                        <Link href={link.url} target="_blank" rel="noopener noreferrer">
                          <span>{link.label}에서 구매하기</span>
                          <span aria-hidden>↗</span>
                        </Link>
                      </Button>
                    </div>
                  )
                })}
              </div>

              <div className="space-y-4">
                <SectionTitle title="영양 정보 (100g 기준)" />
                <dl className="grid grid-cols-2 gap-4 text-sm">
                  {product.nutrition.map((item) => (
                    <div key={item.label} className="rounded-lg border border-border/60 p-4">
                      <dt className="text-muted-foreground">{item.label}</dt>
                      <dd className="text-lg font-semibold mt-1">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <Card className="bg-muted/60 p-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  각 스토어의 재고와 가격은 실시간으로 변동될 수 있으며, 결제는 해당 스토어에서 안전하게 진행됩니다.
                </p>
              </Card>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

type InfoItemProps = {
  label: string
  value: string
}

function InfoItem({ label, value }: InfoItemProps) {
  return (
    <div className="rounded-xl border border-border/60 p-4">
      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</p>
      <p className="text-base font-semibold mt-1">{value}</p>
    </div>
  )
}

function SectionTitle({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="h-8 w-1 rounded-full bg-primary" />
      <h3 className="text-lg font-semibold">{title}</h3>
    </div>
  )
}

