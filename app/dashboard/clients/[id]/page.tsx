"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function ClientDetail({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { id } = params

  const client = {
    id,
    name: "Moussa Diop",
    email: "moussa@gmail.com",
    phone: "+221 77 123 45 67",
  }

  const contrats = [
    { id: "CON-101", type: "Auto", montant: 150000, statut: "Actif" },
    { id: "CON-304", type: "Habitation", montant: 45000, statut: "Expiré" },
  ]

  return (
    <div className="p-6 text-white bg-black min-h-screen space-y-6">

      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader>
          <CardTitle>{client.name}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-gray-400">
          <p>Email: {client.email}</p>
          <p>Téléphone: {client.phone}</p>
        </CardContent>
      </Card>

      <div>
        <h2 className="text-lg font-semibold mb-4">
          Contrats ({contrats.length})
        </h2>

        <div className="space-y-3">
          {contrats.map((c) => (
            <div
              key={c.id}
              className="flex justify-between items-center bg-zinc-900 p-4 rounded-lg"
            >
              <div>
                <p className="font-medium">{c.type}</p>
                <p className="text-sm text-gray-400">
                  {c.montant.toLocaleString()} FCFA
                </p>
              </div>

              <div className="flex gap-2">
                <Badge>{c.statut}</Badge>

                <Button
                  size="sm"
                  onClick={() =>
                    router.push(`/dashboard/contrats/${c.id}`)
                  }
                >
                  Voir
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}
