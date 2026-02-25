"use client"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
} from "recharts"
import {
  ArrowUpRight,
  ArrowDownRight,
  Phone,
  FileText,
  Mail,
  MessageCircle,
} from "lucide-react"

/* ------------------ MOCK DATA ------------------ */

const revenueData = [
  { month: "Jan", value: 12 },
  { month: "Fév", value: 18 },
  { month: "Mar", value: 22 },
  { month: "Avr", value: 28 },
]

const renewalRate = [{ name: "Renouvellement", value: 72 }]

const upcomingRenewals = [
  {
    client: "Moussa Diop",
    type: "Auto",
    date: "10 Fév 2026",
    price: "120 000 FCFA",
    remaining: "J-8",
  },
  {
    client: "Awa Fall",
    type: "Santé",
    date: "12 Fév 2026",
    price: "90 000 FCFA",
    remaining: "J-10",
  },
]

/* ------------------ PAGE ------------------ */

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-gray-500">
            Bienvenue ! Voici l'état de votre portefeuille d'assurance.
          </p>
        </div>

        <Select defaultValue="today">
          <SelectTrigger className="w-40 bg-[#0f172a80] text-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="today">Aujourd’hui</SelectItem>
            <SelectItem value="week">Cette semaine</SelectItem>
            <SelectItem value="month">Ce mois</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-[#0f172a80] text-white">
          <CardHeader>
            <CardTitle>Expirations proches</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-red-500">8</p>
            <p className="text-sm text-gray-500">Dans les 7 prochains jours</p>
          </CardContent>
        </Card>

        <Card className="bg-[#0f172a80] text-white">
          <CardHeader>
            <CardTitle>Renouvellements planifiés</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-yellow-500">14</p>
            <p className="text-sm text-gray-500">Ce mois-ci</p>
          </CardContent>
        </Card>

        <Card className="bg-[#0f172a80] text-white">
          <CardHeader>
            <CardTitle>Contrats actifs</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <div>
              <p className="text-3xl font-bold">320</p>
              <p className="text-sm text-gray-500">Total</p>
            </div>
            <Badge className="bg-green-100 text-green-700 flex gap-1">
              <ArrowUpRight size={14} /> +12%
            </Badge>
          </CardContent>
        </Card>
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
        {/* RENEWALS LIST */}
        <Card className="lg:col-span-2 bg-[#0f172a80] text-white">
          <CardHeader>
            <CardTitle>Renouvellements à venir</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingRenewals.map((r, i) => (
              <div
                key={i}
                className="flex justify-between items-center border-b pb-2"
              >
                <div>
                  <p className="font-semibold">{r.client}</p>
                  <p className="text-sm text-white">
                    {r.type} • {r.date}
                  </p>
                </div>

                <div className="text-right">
                  <p className="font-semibold">{r.price}</p>
                  <Badge variant="outline" className="text-white">{r.remaining}</Badge>
                </div>
              </div>
            ))}

            <div className="flex justify-between pt-4">
              <Button variant="outline">Voir tout</Button>
              <Button>Envoyer rappel</Button>
            </div>
          </CardContent>
        </Card>
         <div className="flex flex-col gap-5 h-full">
        {/* MONTHLY REVENUE */}
        <Card className="bg-[#0f172a80] text-white h-full">
          <CardHeader>
            <CardTitle>Revenus mensuels</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <XAxis dataKey="month" />
                <YAxis />
                <Bar dataKey="value" fill="#22c55e" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <p className=" font-semibold text-center">
              1 250 000 FCFA • <span className="text-green-600">+18%</span>
            </p>
          </CardContent>
        </Card>

        {/* RENEWAL RATE */}
        <Card className="bg-[#0f172a80] text-white h-full">
          <CardHeader>
            <CardTitle>Taux de renouvellement</CardTitle>
          </CardHeader>
          <CardContent className="h-54">
            <ResponsiveContainer width="100%" height="100%">
                
              <RadialBarChart
                innerRadius="70%"
                outerRadius="100%"
                data={renewalRate}
              >
                
                <RadialBar dataKey="value" fill="#3b82f6" />
                <text
                  x="50%"
                  y="50%"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="text-2xl font-bold text-white"
                >
                  {renewalRate[0].value}%
                </text>
              </RadialBarChart>
            </ResponsiveContainer>
            <p className="text-center text-gray-500">Performance</p>
          </CardContent>
        </Card>
        </div>
      </div>

      {/* BOTTOM GRID */}
      <div className="w-full">
        
        {/* QUICK ACTIONS */}
        <Card className="md:col-span-2 bg-[#0f172a80] text-white">
          <CardHeader>
            <CardTitle>Actions rapides</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="flex gap-2">
              <MessageCircle size={18} /> WhatsApp
            </Button>
            <Button variant="outline" className="flex gap-2">
              <FileText size={18} /> PDF
            </Button>
            <Button variant="outline" className="flex gap-2">
              <Mail size={18} /> Email
            </Button>
            <Button variant="outline" className="flex gap-2">
              <Phone size={18} /> Appel
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
