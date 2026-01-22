'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { TrafficSign } from '@/lib/signs-data'

interface SignCardProps {
  sign: TrafficSign
}

export default function SignCard({ sign }: SignCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow duration-300 cursor-pointer hover:scale-105 transform">
      <CardHeader className="text-center pb-2">
        <div className="text-6xl mb-4">{sign.image}</div>
        <CardTitle className="text-xl">{sign.name}</CardTitle>
        <p className="text-sm text-muted-foreground mt-1">Raqam: {sign.number}</p>
      </CardHeader>
      <CardContent className="text-center">
        <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs rounded-full mb-3">
          {sign.category}
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">{sign.description}</p>
      </CardContent>
    </Card>
  )
}
