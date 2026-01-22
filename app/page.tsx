'use client'

import { useState, useMemo, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import SignCard from '@/components/sign-card'
import type { TrafficSign } from '@/lib/signs-data'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import { FaBook, FaCheckSquare, FaSearch, FaFilter } from 'react-icons/fa'

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [signs, setSigns] = useState<TrafficSign[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetch('/api/signs')
      .then((res) => res.json())
      .then((data) => {
        setSigns(data.data)
        setIsLoading(false)
      })
      .catch((error) => {
        console.error('Error fetching signs:', error)
        setIsLoading(false)
      })
  }, [])

  const categories = ['All', ...new Set(signs.map((sign) => sign.category))]

  const filteredSigns = useMemo(() => {
    return signs
      .filter((sign) => {
        const matchesSearch =
          sign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          sign.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
          sign.description.toLowerCase().includes(searchTerm.toLowerCase())

        const matchesCategory = selectedCategory === 'All' || sign.category === selectedCategory

        return matchesSearch && matchesCategory
      })
      .slice(0, 6)
  }, [searchTerm, selectedCategory, signs])

  return (
    <div className="w-full">
      {/* Hero Section - Traffic Signs */}
      <section className="relative w-full h-96 md:h-[500px] lg:h-[600px] overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-secondary">
        <Image
          src="/images/traffic-signs-hero.jpg"
          alt="Yo'l belgilari"
          fill
          className="object-cover w-full h-full opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/60 to-transparent"></div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-primary-foreground px-4">
            <div className="mb-4 flex justify-center">
              <div className="text-6xl md:text-7xl"><img src="/images/c3611853-1690-4169-920e-ed20a8b52556-Photoroom.png" alt="" width={290} /></div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4 text-balance">Yo'l Belgilari</h1>
            <p className="text-lg md:text-2xl mb-8 text-primary-foreground/90">
              {isLoading ? 'Yuklanmoqda...' : `${signs.length} ta yo'l belgisini o'rganing`}
            </p>
            <Link href="#belglar">
              <Button size="lg" className="gap-2 bg-accent hover:bg-accent/90 text-primary font-semibold">
                Batafsil <ArrowRight size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Belglar Section */}
      <section id="belglar" className="w-full py-16 md:py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-balance">Yo'l Belgilarini Qidirish</h2>
          
          <div className="space-y-6 mb-10">
            <div>
              <label className="text-sm font-semibold mb-3 flex items-center gap-2">
                <FaSearch className="text-primary" />
                Qidirish
              </label>
              <Input
                placeholder="Belgi nomi yoki raqami bo'yicha qidiring..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 border-2 border-border rounded-lg focus:border-primary"
              />
            </div>

            <div>
              <label className="text-sm font-semibold mb-3 flex items-center gap-2">
                <FaFilter className="text-primary" />
                Kategoriya bo'yicha filtr
              </label>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? 'default' : 'outline'}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full font-semibold transition-all ${
                      selectedCategory === category
                        ? 'bg-primary text-primary-foreground'
                        : 'border-primary/30 hover:border-primary hover:bg-primary/5'
                    }`}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">Belgiar yuklanmoqda...</p>
            </div>
          ) : filteredSigns.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {filteredSigns.map((sign) => (
                  <SignCard key={sign.id} sign={sign} />
                ))}
              </div>
              <div className="text-center">
                <Link href="/#belglar">
                  <Button variant="outline" size="lg" className="gap-2 bg-transparent">
                    Barcha belgilarni ko'rish ({signs.length}) <ArrowRight size={20} />
                  </Button>
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">Qidirilgan belgiga javob topilmadi</p>
            </div>
          )}
        </div>
      </section>

      {/* Features Section - Rules and Test */}
      <section className="w-full py-16 md:py-20 bg-gradient-to-b from-muted/30 to-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">Qo'shimcha Ta'lim Manbalaeri</h2>
          <p className="text-center text-muted-foreground text-lg mb-12">Yo'l qoidalari va imtihon uchun to'liq tayyorlanish</p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Traffic Rules Card */}
            <div className="flex flex-col overflow-hidden rounded-xl shadow-xl bg-background border border-border/50 hover:shadow-2xl transition-shadow">
              <div className="relative w-full h-80 md:h-96">
                <Image
                  src="/images/traffic-rules-hero.jpg"
                  alt="Yo'l qoidalari"
                  fill
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60"></div>
              </div>
              <div className="p-6 md:p-8 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <FaBook className="text-2xl text-secondary" />
                    <h3 className="text-3xl font-bold">Yo'l Qoidalari</h3>
                  </div>
                  <p className="text-muted-foreground mb-4 line-clamp-3">
                    Yo'lda xavfsiz harakat qilish uchun zarur bo'lgan barcha qoidalarni to'liq o'rganing. 
                    58 ta qoida va hukumatlarga oid ma'lumotlar.
                  </p>
                </div>
                <Link href="/rules">
                  <Button className="w-full gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                    Qoidalarni o'rganing <ArrowRight size={20} />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Test Card */}
            <div className="flex flex-col overflow-hidden rounded-xl shadow-xl bg-background border border-border/50 hover:shadow-2xl transition-shadow">
              <div className="relative w-full h-80 md:h-96">
                <Image
                  src="/images/test-hero.jpg"
                  alt="Test va imtihon"
                  fill
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60"></div>
              </div>
              <div className="p-6 md:p-8 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <FaCheckSquare className="text-2xl text-accent" />
                    <h3 className="text-3xl font-bold">Test va Imtihon</h3>
                  </div>
                  <p className="text-muted-foreground mb-4 line-clamp-3">
                    105 ta test savollari bilan o'z bilimingizni tekshiring. Oson, o'rta va qiyin darajalar mavjud.
                    Imtihondan o'tishga tayyorlanish uchun ideal.
                  </p>
                </div>
                <Link href="/test">
                  <Button className="w-full gap-2 bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold">
                    Testni boshlang <ArrowRight size={20} />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
