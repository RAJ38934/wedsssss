"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Calculator, IndianRupee, ArrowRight } from "lucide-react"
import { Card } from "@/components/ui/Card"
import { Input } from "@/components/ui/Input"
import { Button } from "@/components/ui/Button"

export default function InvestmentCalculator() {
  const [price, setPrice] = useState("7500000")
  const [downPayment, setDownPayment] = useState("20")
  const [tenure, setTenure] = useState("20")
  const [rate, setRate] = useState("8.5")
  const [calculated, setCalculated] = useState(false)

  const results = useMemo(() => {
    const p = Number(price) || 0
    const dp = (Number(downPayment) || 20) / 100
    const t = (Number(tenure) || 20) * 12
    const r = (Number(rate) || 8.5) / 12 / 100

    const loanAmount = p * (1 - dp)
    const emi = loanAmount * r * Math.pow(1 + r, t) / (Math.pow(1 + r, t) - 1)
    const totalPayment = emi * t
    const totalInterest = totalPayment - loanAmount
    const projectedValue = p * Math.pow(1 + 0.10, Number(tenure) || 20)
    const roi = ((projectedValue - p) / (dp + totalInterest)) * 100

    return {
      loanAmount: Math.round(loanAmount),
      emi: Math.round(emi),
      totalPayment: Math.round(totalPayment),
      totalInterest: Math.round(totalInterest),
      downPaymentAmount: Math.round(p * dp),
      projectedValue: Math.round(projectedValue),
      roi: roi.toFixed(1),
    }
  }, [price, downPayment, tenure, rate])

  const formatCurrency = (val: number) => {
    if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)} Cr`
    if (val >= 100000) return `₹${(val / 100000).toFixed(2)} L`
    return `₹${val.toLocaleString("en-IN")}`
  }

  return (
    <Card className="p-6 md:p-8">
      <div className="flex items-center gap-3 mb-6">
        <Calculator className="h-6 w-6 text-accent" />
        <h3 className="text-xl font-semibold text-primary">Investment Calculator</h3>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <Input label="Property Price (₹)" type="number" value={price} onChange={(e) => { setPrice(e.target.value); setCalculated(false) }} placeholder="e.g. 7500000" />
          <Input label="Down Payment (%)" type="number" value={downPayment} onChange={(e) => { setDownPayment(e.target.value); setCalculated(false) }} placeholder="e.g. 20" min="5" max="100" />
          <Input label="Loan Tenure (Years)" type="number" value={tenure} onChange={(e) => { setTenure(e.target.value); setCalculated(false) }} placeholder="e.g. 20" min="1" max="30" />
          <Input label="Interest Rate (%)" type="number" value={rate} onChange={(e) => { setRate(e.target.value); setCalculated(false) }} placeholder="e.g. 8.5" min="1" max="20" step="0.1" />
          <Button className="w-full" onClick={() => setCalculated(true)}>
            Calculate Returns
          </Button>
        </div>

        <AnimatePresence mode="wait">
          {calculated && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div className="p-4 rounded-xl bg-accent/5 border border-accent/10">
                <p className="text-sm text-muted-foreground">Monthly EMI</p>
                <p className="text-3xl font-bold text-primary">{formatCurrency(results.emi)}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-muted">
                  <p className="text-xs text-muted-foreground">Loan Amount</p>
                  <p className="text-sm font-semibold text-primary">{formatCurrency(results.loanAmount)}</p>
                </div>
                <div className="p-3 rounded-xl bg-muted">
                  <p className="text-xs text-muted-foreground">Down Payment</p>
                  <p className="text-sm font-semibold text-primary">{formatCurrency(results.downPaymentAmount)}</p>
                </div>
                <div className="p-3 rounded-xl bg-muted">
                  <p className="text-xs text-muted-foreground">Total Interest</p>
                  <p className="text-sm font-semibold text-primary">{formatCurrency(results.totalInterest)}</p>
                </div>
                <div className="p-3 rounded-xl bg-muted">
                  <p className="text-xs text-muted-foreground">Total Payment</p>
                  <p className="text-sm font-semibold text-primary">{formatCurrency(results.totalPayment)}</p>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-green-50 border border-green-200">
                <p className="text-sm text-green-700">Projected Value (10% annual appreciation)</p>
                <p className="text-2xl font-bold text-green-700">{formatCurrency(results.projectedValue)}</p>
                <p className="text-xs text-green-600 mt-1">Estimated ROI: {results.roi}%</p>
              </div>
            </motion.div>
          )}

          {!calculated && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center justify-center h-full min-h-[250px] rounded-xl bg-muted"
            >
              <div className="text-center p-6">
                <ArrowRight className="h-12 w-12 text-accent/40 mx-auto" />
                <p className="mt-3 text-sm text-muted-foreground">Enter your details and click calculate to see estimated returns</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Card>
  )
}
