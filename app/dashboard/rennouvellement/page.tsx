"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const renewals = [
  {
    id: 1,
    client: "Moussa Diop",
    contract: "Auto",
    expireAt: "2026-02-15",
    amount: 85000,
  },
  {
    id: 2,
    client: "Awa Ndiaye",
    contract: "Santé",
    expireAt: "2026-02-10",
    amount: 120000,
  },
]

function daysLeft(date: string) {
  const now = new Date()
  const end = new Date(date)
  return Math.ceil(
    (end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
  )
}

export default function RenouvellementsPage() {
  return (
    <div className="space-y-6 bg-[#0f172a80] text-white">
      <h1 className="text-2xl font-bold">Renouvellements</h1>
      <p className="text-muted-foreground">
        Contrats arrivant à expiration
      </p>

      <Card>
        <CardHeader>
          <CardTitle>À renouveler</CardTitle>
        </CardHeader>
        <CardContent>
          <table className="w-full text-sm">
            <thead className="bg-muted">
              <tr>
                <th className="p-3 text-left">Client</th>
                <th className="p-3">Contrat</th>
                <th className="p-3">Expire le</th>
                <th className="p-3">Jours restants</th>
                <th className="p-3">Montant</th>
                <th className="p-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {renewals.map((r) => (
                <tr key={r.id} className="border-t">
                  <td className="p-3">{r.client}</td>
                  <td className="p-3">{r.contract}</td>
                  <td className="p-3">{r.expireAt}</td>
                  <td className="p-3 font-semibold">
                    {daysLeft(r.expireAt)} jours
                  </td>
                  <td className="p-3">
                    {r.amount.toLocaleString()} FCFA
                  </td>
                  <td className="p-3">
                    <div className="flex gap-2 justify-center">
                      <Button size="sm">Rappel</Button>
                      <Button size="sm" variant="outline" className="bg-white text-black">
                        Renouvelé
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
