'use client'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { trafficRules } from '@/lib/rules-data'
import { FaStar, FaExclamationTriangle, FaBook } from 'react-icons/fa'

export default function RulesPage() {
  const importantRules = trafficRules.filter((rule) => rule.isImportant)

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-3 text-balance flex items-center gap-3">
           <img src="public/images/c3611853-1690-4169-920e-ed20a8b52556.png" alt="" />
          </h1>
          <p className="text-lg text-primary-foreground/90">
            Jami {trafficRules.length} ta muhim qoida bilan tanishib chiqing. Xavfsiz harakat uchun zarur.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
            <FaStar className="text-secondary text-2xl" />
            Eng Muhim Qoidalar
          </h2>
          <div className="mb-6 p-4 bg-secondary/10 border-l-4 border-secondary rounded-lg">
            <p className="text-sm text-secondary font-semibold">
              ⚠️ Quyidagi {importantRules.length} ta qoida hayotiy ahamiyatga ega. Ular bilan tanishib chiqing.
            </p>
          </div>

        <Accordion type="single" collapsible className="w-full space-y-2">
          {importantRules.map((rule) => (
            <AccordionItem key={rule.id} value={`rule-${rule.id}`} className="border-2 border-secondary/30 rounded-lg overflow-hidden hover:border-secondary/60 transition">
              <AccordionTrigger className="px-4 py-3 hover:bg-secondary/5">
                <div className="flex items-start gap-3 text-left">
                  <FaStar className="text-lg text-secondary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold">{rule.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{rule.category}</p>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-4 py-3 text-muted-foreground bg-secondary/5">
                {rule.description}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      <div className="mt-12">
        <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
          <FaBook className="text-primary text-2xl" />
          Barchasi {trafficRules.length} ta Qoida
        </h2>
        <Accordion type="single" collapsible className="w-full space-y-2">
          {trafficRules.map((rule) => (
            <AccordionItem key={rule.id} value={`rule-${rule.id}`} className="border border-border/50 rounded-lg overflow-hidden hover:border-primary/50 transition">
              <AccordionTrigger className="px-4 py-3 hover:bg-muted/30">
                <div className="flex items-start gap-3 text-left">
                  <div className="text-lg mt-1 flex-shrink-0">
                    {rule.isImportant ? (
                      <FaExclamationTriangle className="text-secondary" />
                    ) : (
                      <FaBook className="text-primary" />
                    )}
                  </div>
                  <div>
                    <p className="font-semibold">{rule.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{rule.category}</p>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-4 py-3 text-muted-foreground bg-muted/20">
                {rule.description}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
      </div>
    </div>
  )
}
