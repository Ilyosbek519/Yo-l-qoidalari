export interface TrafficSign {
  id: number
  number: string
  name: string
  category: string
  description: string
  image: string
}

export const trafficSigns: TrafficSign[] = [
  {
    id: 1,
    number: '1.1',
    name: 'Stop',
    category: 'Ordering',
    description: 'Haydovchi to\'liq to\'xtab turishi kerak',
    image: '🛑',
  },
  {
    id: 2,
    number: '1.2',
    name: 'Yo\'l berish',
    category: 'Ordering',
    description: 'Boshqa haydovchiga yo\'l berish kerak',
    image: '⛔',
  },
  {
    id: 3,
    number: '2.1',
    name: 'Yo\'l bosh',
    category: 'Informative',
    description: 'Asosiy yo\'lning boshi',
    image: '🟩',
  },
  {
    id: 4,
    number: '2.2',
    name: 'Yo\'l oxiri',
    category: 'Informative',
    description: 'Yo\'lning oxiri yoki to\'xtatish maydoni',
    image: '🟥',
  },
  {
    id: 5,
    number: '3.1',
    name: 'Tezlikni chegaralash',
    category: 'Limiting',
    description: 'Maksimal tezlik chegarasi',
    image: '⚪',
  },
  {
    id: 6,
    number: '3.2',
    name: 'Tezlikni oshirish',
    category: 'Limiting',
    description: 'Minimal tavsiya etiladigan tezlik',
    image: '🔵',
  },
  {
    id: 7,
    number: '4.1',
    name: 'To\'g\'ri borish',
    category: 'Prescriptive',
    description: 'Faqat ko\'rsatilgan yo\'nalishda borish kerak',
    image: '➡️',
  },
  {
    id: 8,
    number: '4.2',
    name: 'Chapga o\'tish',
    category: 'Prescriptive',
    description: 'Chapga o\'tish tavsiya etilinadi',
    image: '↖️',
  },
  {
    id: 9,
    number: '4.3',
    name: 'O\'ngga o\'tish',
    category: 'Prescriptive',
    description: 'O\'ngga o\'tish tavsiya etilinadi',
    image: '↗️',
  },
  {
    id: 10,
    number: '5.1',
    name: 'Piyodalarni o\'tish',
    category: 'Information',
    description: 'Piyodalarni o\'tish o\'rni',
    image: '🚶',
  },
  {
    id: 11,
    number: '5.2',
    name: 'Avtobusning to\'xtash joyi',
    category: 'Information',
    description: 'Avtobusning to\'xtash joyi',
    image: '🚌',
  },
  {
    id: 12,
    number: '5.3',
    name: 'Taksi to\'xtamasi',
    category: 'Information',
    description: 'Taksi xizmati to\'xtash joyi',
    image: '🚕',
  },
  {
    id: 13,
    number: '6.1',
    name: 'Xavfli bo\'g\'in',
    category: 'Warning',
    description: 'Oldinda xavfli bo\'g\'in bor',
    image: '⚠️',
  },
  {
    id: 14,
    number: '6.2',
    name: 'Yo\'l ta\'mirlash',
    category: 'Warning',
    description: 'Oldinda yo\'l ta\'mirlash ishlar bor',
    image: '🏗️',
  },
  {
    id: 15,
    number: '6.3',
    name: 'Piyoda yo\'li',
    category: 'Warning',
    description: 'Piyodalarning ko\'payishi ehtimoli',
    image: '👥',
  },
]
