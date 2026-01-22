export interface TrafficSign {
  id: number
  number: string
  name: string
  category: string
  description: string
  image: string
}

const trafficSignsData: TrafficSign[] = [
  // Warning Signs (1.x)
  { id: 1, number: '1.1', name: 'Dangerous Curve', category: 'Warning', description: 'Oldinda xavfli burilish bor', image: '⚠️' },
  { id: 2, number: '1.2', name: 'Double Curve', category: 'Warning', description: 'Oldinda ikki tomonlama burilish bor', image: '⚠️' },
  { id: 3, number: '1.3', name: 'Steep Hill', category: 'Warning', description: 'Oldinda ko\'cha tik ko\'tariladi', image: '⚠️' },
  { id: 4, number: '1.4', name: 'Steep Descent', category: 'Warning', description: 'Oldinda tik qiyalik bor', image: '⚠️' },
  { id: 5, number: '1.5', name: 'Slippery Road', category: 'Warning', description: 'Yo\'l silliq va xavfli', image: '⚠️' },
  { id: 6, number: '1.6', name: 'Road Works', category: 'Warning', description: 'Yo\'l ta\'mirlash ishlar bor', image: '🚧' },
  { id: 7, number: '1.7', name: 'Traffic Signals', category: 'Warning', description: 'Oldinda svetofor bor', image: '🚦' },
  { id: 8, number: '1.8', name: 'Pedestrian Zone', category: 'Warning', description: 'Piyodalar ko\'p bo\'lishi mumkin', image: '🚶' },
  { id: 9, number: '1.9', name: 'School', category: 'Warning', description: 'Oldinda maktab bor', image: '🏫' },
  { id: 10, number: '1.10', name: 'Hospital', category: 'Warning', description: 'Oldinda shifoxona bor', image: '🏥' },
  { id: 11, number: '1.11', name: 'Animal Crossing', category: 'Warning', description: 'Hayvonlar yo\'lni kesib o\'tishi mumkin', image: '🦌' },
  { id: 12, number: '1.12', name: 'Falling Rocks', category: 'Warning', description: 'Toshlar tushib kelishi mumkin', image: '⚠️' },
  { id: 13, number: '1.13', name: 'Wind', category: 'Warning', description: 'Kuchli shamol bo\'lishi mumkin', image: '💨' },
  { id: 14, number: '1.14', name: 'Visibility Restricted', category: 'Warning', description: 'Ko\'rinish cheklangan', image: '⚠️' },
  { id: 15, number: '1.15', name: 'Railroad Crossing', category: 'Warning', description: 'Temir yo\'l kesish', image: '🚂' },
  { id: 16, number: '1.16', name: 'Pedestrian Crossing', category: 'Warning', description: 'Piyodalar kesish joyi', image: '🚶' },
  { id: 17, number: '1.17', name: 'Bicycle Crossing', category: 'Warning', description: 'Velosiped kesish joyi', image: '🚴' },
  { id: 18, number: '1.18', name: 'Motorcycle Hazard', category: 'Warning', description: 'Motosikl xavfi', image: '🏍️' },
  { id: 19, number: '1.19', name: 'Uneven Road', category: 'Warning', description: 'Yo\'l notekis', image: '⚠️' },
  { id: 20, number: '1.20', name: 'Lane Ends', category: 'Warning', description: 'Chiziq tugadi', image: '⚠️' },

  // Prohibition Signs (2.x)
  { id: 21, number: '2.1', name: 'No Entry', category: 'Prohibition', description: 'Kirish mumkin emas', image: '⛔' },
  { id: 22, number: '2.2', name: 'No Passing', category: 'Prohibition', description: 'O\'tish mumkin emas', image: '⛔' },
  { id: 23, number: '2.3', name: 'No Parking', category: 'Prohibition', description: 'Toʻxtash mumkin emas', image: '🚫' },
  { id: 24, number: '2.4', name: 'Speed Limit 30', category: 'Prohibition', description: 'Maksimal tezlik 30 km/h', image: '30' },
  { id: 25, number: '2.5', name: 'Speed Limit 50', category: 'Prohibition', description: 'Maksimal tezlik 50 km/h', image: '50' },
  { id: 26, number: '2.6', name: 'Speed Limit 60', category: 'Prohibition', description: 'Maksimal tezlik 60 km/h', image: '60' },
  { id: 27, number: '2.7', name: 'Speed Limit 70', category: 'Prohibition', description: 'Maksimal tezlik 70 km/h', image: '70' },
  { id: 28, number: '2.8', name: 'Speed Limit 80', category: 'Prohibition', description: 'Maksimal tezlik 80 km/h', image: '80' },
  { id: 29, number: '2.9', name: 'Speed Limit 90', category: 'Prohibition', description: 'Maksimal tezlik 90 km/h', image: '90' },
  { id: 30, number: '2.10', name: 'Speed Limit 100', category: 'Prohibition', description: 'Maksimal tezlik 100 km/h', image: '100' },
  { id: 31, number: '2.11', name: 'Speed Limit 110', category: 'Prohibition', description: 'Maksimal tezlik 110 km/h', image: '110' },
  { id: 32, number: '2.12', name: 'Speed Limit 120', category: 'Prohibition', description: 'Maksimal tezlik 120 km/h', image: '120' },
  { id: 33, number: '2.13', name: 'No Trucks', category: 'Prohibition', description: 'Yuk avtomobillari mumkin emas', image: '🚫' },
  { id: 34, number: '2.14', name: 'No Motorcycles', category: 'Prohibition', description: 'Motosikl mumkin emas', image: '🚫' },
  { id: 35, number: '2.15', name: 'No Bicycles', category: 'Prohibition', description: 'Velosiped mumkin emas', image: '🚫' },
  { id: 36, number: '2.16', name: 'No Horns', category: 'Prohibition', description: 'Signal berish mumkin emas', image: '🚫' },
  { id: 37, number: '2.17', name: 'No Right Turn', category: 'Prohibition', description: 'Oʻngga burilish mumkin emas', image: '🚫' },
  { id: 38, number: '2.18', name: 'No Left Turn', category: 'Prohibition', description: 'Chapga burilish mumkin emas', image: '🚫' },
  { id: 39, number: '2.19', name: 'No U-Turn', category: 'Prohibition', description: 'Orqaga qaytish mumkin emas', image: '🚫' },
  { id: 40, number: '2.20', name: 'No Stopping', category: 'Prohibition', description: 'Toʻxtash va turish mumkin emas', image: '🚫' },

  // Mandatory Signs (3.x)
  { id: 41, number: '3.1', name: 'Keep Right', category: 'Mandatory', description: 'Oʻng tomondan borish kerak', image: '➡️' },
  { id: 42, number: '3.2', name: 'Keep Left', category: 'Mandatory', description: 'Chap tomondan borish kerak', image: '⬅️' },
  { id: 43, number: '3.3', name: 'Go Straight', category: 'Mandatory', description: 'Toʻgʻri borish kerak', image: '⬆️' },
  { id: 44, number: '3.4', name: 'Turn Right', category: 'Mandatory', description: 'Oʻngga burilish kerak', image: '↗️' },
  { id: 45, number: '3.5', name: 'Turn Left', category: 'Mandatory', description: 'Chapga burilish kerak', image: '↖️' },
  { id: 46, number: '3.6', name: 'Go Straight or Right', category: 'Mandatory', description: 'Toʻgʻri yoki oʻngga borish kerak', image: '↗️' },
  { id: 47, number: '3.7', name: 'Go Straight or Left', category: 'Mandatory', description: 'Toʻgʻri yoki chapga borish kerak', image: '↖️' },
  { id: 48, number: '3.8', name: 'Roundabout', category: 'Mandatory', description: 'Aylanishli kesishmada borish kerak', image: '🔄' },
  { id: 49, number: '3.9', name: 'Mandatory Headlights', category: 'Mandatory', description: 'Faralarni yoqish kerak', image: '💡' },
  { id: 50, number: '3.10', name: 'Mandatory Wipers', category: 'Mandatory', description: 'Steklo terish kerak', image: '🌧️' },
  { id: 51, number: '3.11', name: 'Mandatory Chain', category: 'Mandatory', description: 'Zanjir o\'rnatish kerak', image: '⛓️' },
  { id: 52, number: '3.12', name: 'Winter Tires', category: 'Mandatory', description: 'Qishki shinalar kerak', image: '❄️' },
  { id: 53, number: '3.13', name: 'Minimum Speed', category: 'Mandatory', description: 'Minimal tezlik 50 km/h', image: '50' },
  { id: 54, number: '3.14', name: 'Sound Horn', category: 'Mandatory', description: 'Signal berish kerak', image: '📯' },
  { id: 55, number: '3.15', name: 'Use Lights', category: 'Mandatory', description: 'Chiroq ishlatish kerak', image: '💡' },
  { id: 56, number: '3.16', name: 'Use Side Lights', category: 'Mandatory', description: 'Yon chiroq ishlatish kerak', image: '💡' },
  { id: 57, number: '3.17', name: 'Bus Lane', category: 'Mandatory', description: 'Avtobuslar uchun chiziq', image: '🚌' },
  { id: 58, number: '3.18', name: 'Cycle Lane', category: 'Mandatory', description: 'Velesiped uchun chiziq', image: '🚴' },
  { id: 59, number: '3.19', name: 'Lane for Disabled', category: 'Mandatory', description: 'Nogʻirotlar uchun chiziq', image: '♿' },
  { id: 60, number: '3.20', name: 'Tram Only', category: 'Mandatory', description: 'Faqat tramvay uchun', image: '🚊' },

  // Informational Signs (4.x)
  { id: 61, number: '4.1', name: 'Pedestrian Crossing', category: 'Information', description: 'Piyodalar kesish joyi', image: '🚶' },
  { id: 62, number: '4.2', name: 'Bus Stop', category: 'Information', description: 'Avtobusning toʻxtash joyi', image: '🚌' },
  { id: 63, number: '4.3', name: 'Taxi Rank', category: 'Information', description: 'Taksi toʻxtamasi', image: '🚕' },
  { id: 64, number: '4.4', name: 'Bike Rental', category: 'Information', description: 'Velosiped ijyarasi', image: '🚴' },
  { id: 65, number: '4.5', name: 'Hospital', category: 'Information', description: 'Shifoxona', image: '🏥' },
  { id: 66, number: '4.6', name: 'Police Station', category: 'Information', description: 'Politsiya bölimi', image: '🚔' },
  { id: 67, number: '4.7', name: 'Fire Station', category: 'Information', description: 'Oʻtindirgichlar bölimi', image: '🚒' },
  { id: 68, number: '4.8', name: 'Parking', category: 'Information', description: 'Toʻxtash joyi', image: '🅿️' },
  { id: 69, number: '4.9', name: 'Hotel', category: 'Information', description: 'Mehmonxona', image: '🏨' },
  { id: 70, number: '4.10', name: 'Restaurant', category: 'Information', description: 'Restoran', image: '🍽️' },
  { id: 71, number: '4.11', name: 'Fuel Station', category: 'Information', description: 'Yoqilg\'i qoʻyish joyi', image: '⛽' },
  { id: 72, number: '4.12', name: 'Camping', category: 'Information', description: 'Kemping joyi', image: '⛺' },
  { id: 73, number: '4.13', name: 'Picnic Area', category: 'Information', description: 'Piknik joyi', image: '🧺' },
  { id: 74, number: '4.14', name: 'Telephone', category: 'Information', description: 'Telefon', image: '☎️' },
  { id: 75, number: '4.15', name: 'Tourist Information', category: 'Information', description: 'Turizm boʻyicha maʼlumot', image: '🛈' },
  { id: 76, number: '4.16', name: 'First Aid', category: 'Information', description: 'Birinchi tibbiy yordam', image: '🏥' },
  { id: 77, number: '4.17', name: 'ATM', category: 'Information', description: 'Pul mashina', image: '🏦' },
  { id: 78, number: '4.18', name: 'Water Fountain', category: 'Information', description: 'Suv buloʻri', image: '💧' },
  { id: 79, number: '4.19', name: 'Disabled Parking', category: 'Information', description: 'Nogʻirotlar uchun toʻxtash', image: '♿' },
  { id: 80, number: '4.20', name: 'EV Charging', category: 'Information', description: 'Elektromobil quvvati', image: '🔌' },

  // Regulatory Signs (5.x)
  { id: 81, number: '5.1', name: 'One Way Street', category: 'Regulatory', description: 'Bir tomonlama yo\'l', image: '➡️' },
  { id: 82, number: '5.2', name: 'Divided Highway', category: 'Regulatory', description: 'Boʻlingan yo\'l', image: '🛣️' },
  { id: 83, number: '5.3', name: 'Dead End', category: 'Regulatory', description: 'Tup yo\'l', image: '🚫' },
  { id: 84, number: '5.4', name: 'Priority Road', category: 'Regulatory', description: 'Asosiy yo\'l', image: '🟨' },
  { id: 85, number: '5.5', name: 'End of Priority', category: 'Regulatory', description: 'Asosiy yo\'lning oxiri', image: '🟫' },
  { id: 86, number: '5.6', name: 'Yield', category: 'Regulatory', description: 'Yo\'l berish', image: '⬜' },
  { id: 87, number: '5.7', name: 'Stop Sign', category: 'Regulatory', description: 'Toʻxtash belgisi', image: '🛑' },
  { id: 88, number: '5.8', name: 'Begin Motorway', category: 'Regulatory', description: 'Avto yo\'lning boshi', image: '🛣️' },
  { id: 89, number: '5.9', name: 'End Motorway', category: 'Regulatory', description: 'Avto yo\'lning oxiri', image: '🛣️' },
  { id: 90, number: '5.10', name: 'Parking Zone Begin', category: 'Regulatory', description: 'Toʻxtash zonasining boshi', image: '🅿️' },
  { id: 91, number: '5.11', name: 'Parking Zone End', category: 'Regulatory', description: 'Toʻxtash zonasining oxiri', image: '🅿️' },
  { id: 92, number: '5.12', name: 'Restricted Zone Begin', category: 'Regulatory', description: 'Cheklangan zona boshi', image: '🚫' },
  { id: 93, number: '5.13', name: 'Restricted Zone End', category: 'Regulatory', description: 'Cheklangan zona oxiri', image: '🚫' },
  { id: 94, number: '5.14', name: 'Speed Zone Begin', category: 'Regulatory', description: 'Tezlik zonasining boshi', image: '50' },
  { id: 95, number: '5.15', name: 'Speed Zone End', category: 'Regulatory', description: 'Tezlik zonasining oxiri', image: '⬜' },
  { id: 96, number: '5.16', name: 'Residential Area', category: 'Regulatory', description: 'Yashaydigan zona', image: '🏘️' },
  { id: 97, number: '5.17', name: 'Pedestrian Zone', category: 'Regulatory', description: 'Piyodalar zonasi', image: '🚶' },
  { id: 98, number: '5.18', name: 'Shared Space', category: 'Regulatory', description: 'Birgalikda ishlatish joyi', image: '👥' },
  { id: 99, number: '5.19', name: 'Bicycle Zone', category: 'Regulatory', description: 'Velosiped zonasi', image: '🚴' },
  { id: 100, number: '5.20', name: 'National Road', category: 'Regulatory', description: 'Milliy yo\'l', image: '🛣️' },

  // Additional Information Signs (6.x)
  { id: 101, number: '6.1', name: 'Distance to City', category: 'Information', description: 'Shaharggacha masofа', image: '📍' },
  { id: 102, number: '6.2', name: 'Kilometers', category: 'Information', description: 'Masofа km da', image: '📏' },
  { id: 103, number: '6.3', name: 'Route Number', category: 'Information', description: 'Yo\'l raqami', image: '🔢' },
  { id: 104, number: '6.4', name: 'Junction Number', category: 'Information', description: 'Kesishma raqami', image: '🔢' },
  { id: 105, number: '6.5', name: 'Altitude', category: 'Information', description: 'Balandlik', image: '⛰️' },
  { id: 106, number: '6.6', name: 'Weather Info', category: 'Information', description: 'Obhava maʼlumoti', image: '🌦️' },
  { id: 107, number: '6.7', name: 'Traffic Info', category: 'Information', description: 'Harakat maʼlumoti', image: '🚗' },
  { id: 108, number: '6.8', name: 'Toll Booth', category: 'Information', description: 'Toʻlov buyi', image: '💰' },
  { id: 109, number: '6.9', name: 'Parking Fee', category: 'Information', description: 'Toʻxtash toʻlovi', image: '💰' },
  { id: 110, number: '6.10', name: 'Service Area', category: 'Information', description: 'Xizmat sohasi', image: '🔧' },
]

export async function GET() {
  return Response.json({
    success: true,
    count: trafficSignsData.length,
    data: trafficSignsData,
  })
}

export async function POST(request: Request) {
  const { category } = await request.json()

  if (category) {
    const filtered = trafficSignsData.filter((sign) => sign.category === category)
    return Response.json({
      success: true,
      count: filtered.length,
      data: filtered,
    })
  }

  return Response.json({
    success: true,
    count: trafficSignsData.length,
    data: trafficSignsData,
  })
}
