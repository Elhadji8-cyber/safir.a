"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const documents = [
  {
    id: 1,
    client: "Moussa Diop",
    type: "Permis de conduire",
    contract: "Auto",
    date: "2026-02-01",
    status: "Reçu",
  },
  {
    id: 2,
    client: "Awa Ndiaye",
    type: "Carte grise",
    contract: "Auto",
    date: "2026-02-02",
    status: "Validé",
  },
]

export default function DocumentsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Documents</h1>
      <p className="text-muted-foreground">
        Documents envoyés par les clients
      </p>

      <Card>
        <CardHeader>
          <CardTitle>Liste des documents</CardTitle>
        </CardHeader>
        <CardContent>
          <table className="w-full text-sm">
            <thead className="bg-muted">
              <tr>
                <th className="p-3 text-left">Client</th>
                <th className="p-3">Type</th>
                <th className="p-3">Contrat</th>
                <th className="p-3">Date</th>
                <th className="p-3">Statut</th>
                <th className="p-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {documents.map((doc) => (
                <tr key={doc.id} className="border-t">
                  <td className="p-3">{doc.client}</td>
                  <td className="p-3">{doc.type}</td>
                  <td className="p-3">{doc.contract}</td>
                  <td className="p-3">{doc.date}</td>
                  <td className="p-3 font-semibold">
                    {doc.status}
                  </td>
                  <td className="p-3">
                    <div className="flex gap-2 justify-center">
                      <Button size="sm" variant="outline" className="bg-white text-black">
                        Télécharger
                      </Button>
                      <Button size="sm">Valider</Button>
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
