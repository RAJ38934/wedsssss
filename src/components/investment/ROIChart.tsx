"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { BarChart3, TrendingUp } from "lucide-react"
import { Card } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"

const roiData = [
  { area: "Sector 12\n(Jewar Airport)", appreciation: 42, color: "bg-green-500", badge: "Best Value" },
  { area: "Sector 10\n(Near Airport)", appreciation: 35, color: "bg-accent", badge: "High Growth" },
  { area: "Yamuna\nExpressway", appreciation: 30, color: "bg-blue-500", badge: "Hotspot" },
  { area: "Tech Zone 4", appreciation: 25, color: "bg-primary", badge: "Premium" },
  { area: "Knowledge\nPark", appreciation: 22, color: "bg-amber-500", badge: "Affordable" },
]

const yearlyData = [
  { year: "2022", sectors: [10, 8, 7, 6, 5] },
  { year: "2023", sectors: [15, 12, 10, 8, 7] },
  { year: "2024", sectors: [22, 18, 15, 12, 10] },
  { year: "2025", sectors: [30, 25, 20, 16, 14] },
  { year: "2026", sectors: [42, 35, 30, 25, 22] },
]

export default function ROIChart() {
  const [activeBar, setActiveBar] = useState<number | null>(null)
  const [viewMode, setViewMode] = useState<"current" | "trend">("current")

  return (
    <Card className="p-6 md:p-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <BarChart3 className="h-6 w-6 text-accent" />
          <h3 className="text-xl font-semibold text-primary">ROI Comparison</h3>
        </div>
        <div className="flex gap-1 bg-muted rounded-lg p-1">
          <button
            onClick={() => setViewMode("current")}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${viewMode === "current" ? "bg-white text-primary shadow-sm" : "text-muted-foreground hover:text-primary"}`}
          >
            Current
          </button>
          <button
            onClick={() => setViewMode("trend")}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${viewMode === "trend" ? "bg-white text-primary shadow-sm" : "text-muted-foreground hover:text-primary"}`}
          >
            Trend
          </button>
        </div>
      </div>

      {viewMode === "current" ? (
        <div className="space-y-4">
          {roiData.map((item, i) => (
            <div
              key={item.area}
              className="relative"
              onMouseEnter={() => setActiveBar(i)}
              onMouseLeave={() => setActiveBar(null)}
            >
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-primary font-medium whitespace-pre-line leading-tight">{item.area}</span>
                <div className="flex items-center gap-2">
                  <Badge variant={item.badge === "High Growth" ? "accent" : item.badge === "Premium" ? "navy" : item.badge === "Best Value" ? "green" : "amber"} className="text-[10px] px-1.5 py-0">
                    {item.badge}
                  </Badge>
                  <span className="font-bold text-primary min-w-[3rem] text-right">{item.appreciation}%</span>
                </div>
              </div>
              <div className="h-7 rounded-full bg-muted overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${item.appreciation}%` }}
                  transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
                  className={`h-full rounded-full ${item.color} flex items-center justify-end pr-2`}
                  style={{ minWidth: activeBar === i ? `${item.appreciation}%` : undefined }}
                />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="relative pt-6">
          <div className="flex items-end gap-2 h-48">
            {yearlyData.map((year, yi) => (
              <div key={year.year} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex gap-0.5 items-end h-full">
                  {year.sectors.map((val, si) => (
                    <motion.div
                      key={si}
                      initial={{ height: 0 }}
                      animate={{ height: `${val * 3.5}px` }}
                      transition={{ duration: 0.6, delay: yi * 0.1 + si * 0.05 }}
                      className={`flex-1 rounded-t-sm ${roiData[si].color} opacity-${si === 0 ? "100" : si === 1 ? "90" : si === 2 ? "80" : si === 3 ? "70" : "60"}`}
                      title={`${roiData[si].area.trim()}: ${val}%`}
                    />
                  ))}
                </div>
                <span className="text-[10px] text-muted-foreground font-medium">{year.year}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-3 justify-center">
            {roiData.slice(0, 3).map((item) => (
              <div key={item.area} className="flex items-center gap-1.5">
                <div className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                <span className="text-[10px] text-muted-foreground">{item.area.replace("\n", " ")}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  )
}
