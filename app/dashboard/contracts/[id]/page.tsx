"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import { use } from "react"
import { IoIosArrowBack, IoMdDocument, IoMdRefresh } from "react-icons/io"
import { MdPerson, MdCalendarToday, MdAttachMoney } from "react-icons/md"
import Link from "next/link"

export default function ContratDetail({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  const { id } = use(params)

  // Simulation des données du contrat (À terme, fetch via ton API Go)
  const contrat = {
    id: id,
    clientName: "Moussa Diop",
    clientId: "12345",
    type: "Automobile (Tous Risques)",
    montant: 150000,
    statut: "Actif",
    dateDebut: "01/01/2025",
    dateFin: "01/01/2026",
    immatriculation: "DK-1234-AB", // Détail spécifique assurance
  }

  // Calculer si le contrat expire bientôt (exemple simple)
  const estUrgent = true 

  return (
    <div className="p-6 bg-[#0a0a0a] min-h-screen text-white space-y-6">
      {/* Header : Retour et Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            onClick={() => router.back()} 
            className="text-gray-400 hover:text-white p-0"
          >
            <IoIosArrowBack size={24} />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Contrat #{contrat.id}</h1>
            <p className="text-sm text-gray-500">{contrat.type}</p>
          </div>
        </div>

        <div className="flex gap-2">
          <Link href={`/dashboard/contrats/${id}/renouvellement`}>
            <Button className="bg-emerald-600 hover:bg-emerald-700 font-bold">
              <IoMdRefresh className="mr-2" /> Renouveler
            </Button>
          </Link>
          <Link href={`/dashboard/contracts/${id}/documents`}>
            <Button variant="outline" className="border-zinc-700">
              <IoMdDocument className="mr-2" /> Documents PDF
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Colonne Principale : Détails Techniques */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-zinc-900 border-zinc-800 text-white">
            <CardHeader className="border-b border-zinc-800">
              <CardTitle className="text-lg">Détails de la Police</CardTitle>
            </CardHeader>
            <CardContent className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <p className="text-xs text-gray-500 uppercase tracking-wider">Type de Risque</p>
                <p className="font-medium text-emerald-400">{contrat.type}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-gray-500 uppercase tracking-wider">Immatriculation / Objet</p>
                <p className="font-medium">{contrat.immatriculation}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-gray-500 uppercase tracking-wider">Date d'effet</p>
                <div className="flex items-center gap-2">
                  <MdCalendarToday className="text-gray-400" />
                  <span>{contrat.dateDebut}</span>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-gray-500 uppercase tracking-wider">Échéance</p>
                <div className="flex items-center gap-2 font-bold text-red-400">
                  <MdCalendarToday />
                  <span>{contrat.dateFin}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Widget Financier */}
          <Card className="bg-zinc-900 border-zinc-800 text-white">
            <CardContent className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-emerald-500/10 rounded-full text-emerald-500">
                  <MdAttachMoney size={24} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase">Prime Totale</p>
                  <p className="text-2xl font-bold">{contrat.montant.toLocaleString()} FCFA</p>
                </div>
              </div>
              <Badge className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 px-4 py-1">
                {contrat.statut}
              </Badge>
            </CardContent>
          </Card>
        </div>

        {/* Colonne Droite : Lien Client & Urgence */}
        <div className="space-y-6">
          <Card className="bg-zinc-900 border-zinc-800 text-white">
            <CardHeader>
              <CardTitle className="text-sm text-gray-400 uppercase">Assuré</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-zinc-800 rounded-lg">
                  <MdPerson size={24} className="text-emerald-500" />
                </div>
                <div className="font-bold">{contrat.clientName}</div>
              </div>
              <Button 
                variant="secondary" 
                className="w-full text-xs"
                onClick={() => router.push(`/dashboard/clients/${contrat.clientId}`)}
              >
                Voir le profil complet
              </Button>
            </CardContent>
          </Card>

          {/* Alerte Renouvellement */}
          {estUrgent && (
            <div className="p-4 bg-orange-500/10 border border-orange-500/20 rounded-xl">
              <p className="text-orange-500 text-sm font-bold flex items-center gap-2">
                ⚠️ Attention
              </p>
              <p className="text-xs text-orange-200/70 mt-1">
                Ce contrat arrive à échéance bientôt. Préparez la quittance de renouvellement.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
