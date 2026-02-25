"use client"
import type { IconType } from "react-icons"
import { CiMoneyBill } from "react-icons/ci";
import { CiSaveDown1 } from "react-icons/ci";
import { IoAnalyticsSharp } from "react-icons/io5";
import { MdOutlinePercent } from "react-icons/md";
import { MdOutlineDownloading } from "react-icons/md";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts"

// ------------------
// Fake data (MVP)
// ------------------
type KPIItems = {
  icon:IconType,
  title: string,
  percent: string,
  value: string,
  color: string,
}

const kpis: KPIItems[] = [
  {
    icon: CiMoneyBill,
    title: "Revenu total",
    percent: "+12%",
    value: "1 250 000 CFA",
    color: "text-green-600",
  },
  {
    icon: CiSaveDown1,
    title: "Pertes totales",
    percent: "-5%",
    value: "120 000 CFA",
    color: "text-red-600",
  },
  {
    icon: IoAnalyticsSharp,
    title: "Profit net",
    percent: "+18%",
    value: "1 130 000 CFA",
    color: "text-green-600",
  },
  {
    icon: MdOutlinePercent,
    title: "Marge bénéficiaire",
    percent: "+6%",
    value: "82%",
    color: "text-blue-600",
  },
]

const chartData = [
  { name: "Jan", revenue: 800000, loss: 120000, profit: 680000 },
  { name: "Fév", revenue: 920000, loss: 90000, profit: 830000 },
  { name: "Mar", revenue: 1100000, loss: 150000, profit: 950000 },
  { name: "Avr", revenue: 1250000, loss: 120000, profit: 1130000 },
]

const lossData = [
  { name: "Non renouvelé", value: 45 },
  { name: "Documents manquants", value: 30 },
  { name: "Paiement en retard", value: 25 },
]

const COLORS = ["#ef4444", "#f97316", "#eab308"]

const topContracts = [
  {
    name: "Auto Premium",
    count: 120,
    amount: "24 000 000 FCFA",
    percent: 82,
  },
  {
    name: "Santé Famille",
    count: 90,
    amount: "17 500 000 FCFA",
    percent: 65,
  },
  {
    name: "Habitation",
    count: 60,
    amount: "9 200 000 FCFA",
    percent: 48,
  },
]


// ------------------
// Page
// ------------------

export default function AnalyticsPage() {
  return (
    <div className="space-y-6 bg-black text-white">
      {/* Header */}
      <div className="flex justify-between items-center ">
        <h1 className="text-2xl font-bold">Analyse</h1>

        <div className="flex gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">Période</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>Semaine</DropdownMenuItem>
              <DropdownMenuItem>15 jours</DropdownMenuItem>
              <DropdownMenuItem>Mois</DropdownMenuItem>
              <DropdownMenuItem>Année</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button className="flex items-center gap-2"><MdOutlineDownloading />Exporter</Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.title} className="bg-[#0f172a80] text-white">
              <CardContent className="p-6 ">
                <main className="flex justify-between items-center">
                  <Icon className="h-12 w-12 text-4xl p-1 text-white bg-green-900 rounded-md border" />
                  <p className={`text-xl font-bold ${kpi.color}`}>
                   {kpi.percent}
                    </p>
                </main>
                <p className="text-sm text-slate-700 bg-opacity-50">{kpi.title}</p>
                <p className="text-lg font-semibold mt-2">{kpi.value}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Chart */}
      <Card className="bg-[#0f172a80] text-white">
  <CardHeader>
    <CardTitle>Évolution financière</CardTitle>
  </CardHeader>

  <CardContent className="h-80">
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={chartData}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />

        <Bar
          dataKey="revenue"
          fill="#22c55e"
          name="Revenus"
          radius={[6, 6, 0, 0]}
        />
        <Bar
          dataKey="profit"
          fill="#3b82f6"
          name="Profit"
          radius={[6, 6, 0, 0]}
        />
        <Bar
          dataKey="loss"
          fill="#ef4444"
          name="Pertes"
          radius={[6, 6, 0, 0]}
        />
         </BarChart>
        </ResponsiveContainer>
       </CardContent>
    </Card>
      {/* Bottom cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Loss repartition */}
        <Card className="bg-[#0f172a80] text-white">
          <CardHeader>
            <CardTitle>Répartition des pertes</CardTitle>
          </CardHeader>
          <CardContent className="h-62.5">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={lossData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={80}
                  label
                >
                  {lossData.map((_, index) => (
                    <Cell key={index} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top contracts */}
        <Card className="bg-[#0f172a80] text-white">
  <CardHeader>
    <CardTitle>Top contrats performants</CardTitle>
  </CardHeader>

  <CardContent className="space-y-4">
    {topContracts.map((contract, index) => (
      <div key={contract.name} className="space-y-2">
        {/* Header */}
        <div className="flex justify-between text-sm">
          <span className="font-semibold">
            {index + 1}. {contract.name}
          </span>
          <span className="text-gray-300">
            {contract.count} contrats
          </span>
        </div>

        {/* Barre */}
        <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-green-500 rounded-full"
            style={{ width: `${contract.percent}%` }}
          />
        </div>

        {/* Footer */}
        <div className="flex justify-between text-xs text-gray-400">
          <span>{contract.amount}</span>
          <span>{contract.percent}%</span>
          </div>
         </div>
        ))}
       </CardContent>
     </Card>
      </div>
    </div>
  )
}
