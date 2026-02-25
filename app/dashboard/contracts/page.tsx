"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { IoIosSearch } from "react-icons/io"
import { useRouter } from "next/navigation"

// Types
type Contract = {
  id: string
  clientName: string
  type: string
  montant: number
  statut: "Actif" | "Expiré" | "En attente"
  dateFin: string
}

export default function ContratsPage() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")

  // Données de test
  const [contracts, setContracts] = useState<Contract[]>([
    { 
      id: "CON-101", 
      clientName: "Moussa Diop", 
      type: "Automobile", 
      montant: 150000, 
      statut: "Actif", 
      dateFin: "2026-05-20" 
    },
    { 
      id: "CON-102", 
      clientName: "Awa Ndiaye", 
      type: "Santé", 
      montant: 85000, 
      statut: "En attente", 
      dateFin: "2026-12-01" 
    }
  ])

  // État du formulaire
  const [form, setForm] = useState({
    clientName: "",
    type: "",
    montant: "",
    dateFin: ""
  })

  // Action : Ajouter un contrat
  const handleAddContract = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.clientName || !form.montant) return

    const newContract: Contract = {
      id: `CON-${Math.floor(Math.random() * 1000)}`,
      clientName: form.clientName,
      type: form.type,
      montant: Number(form.montant),
      statut: "Actif",
      dateFin: form.dateFin
    }

    setContracts([newContract, ...contracts])
    setOpen(false)
    setForm({ clientName: "", type: "", montant: "", dateFin: "" })
  }

  // Filtrage
  const filteredContracts = contracts.filter(c => 
    c.clientName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.type.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="p-6 space-y-6 bg-[#0a0a0a] min-h-screen text-white">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Contrats</h1>
          <p className="text-gray-400">Suivi des polices d'assurance actives</p>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold">
              + Nouveau Contrat
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-zinc-900 text-white border-zinc-800">
            <DialogHeader>
              <DialogTitle>Créer un Contrat</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddContract} className="space-y-4">
              <div className="space-y-2">
                <Label>Client (Propriétaire)</Label>
                <Select onValueChange={(val) => setForm({...form, clientName: val})}>
                  <SelectTrigger className="bg-zinc-800 border-zinc-700">
                    <SelectValue placeholder="Choisir un client" />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-900 text-white border-zinc-800">
                    <SelectItem value="Moussa Diop">Moussa Diop</SelectItem>
                    <SelectItem value="Awa Ndiaye">Awa Ndiaye</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Type d'assurance</Label>
                  <Input 
                    placeholder="Ex: Auto" 
                    className="bg-zinc-800 border-zinc-700"
                    value={form.type}
                    onChange={(e) => setForm({...form, type: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Montant (FCFA)</Label>
                  <Input 
                    type="number" 
                    placeholder="150000" 
                    className="bg-zinc-800 border-zinc-700"
                    value={form.montant}
                    onChange={(e) => setForm({...form, montant: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Date d'échéance</Label>
                <Input 
                  type="date" 
                  className="bg-zinc-800 border-zinc-700"
                  value={form.dateFin}
                  onChange={(e) => setForm({...form, dateFin: e.target.value})}
                />
              </div>

              <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white mt-4">
                Valider le contrat
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 overflow-hidden">
        <div className="p-4 border-b border-zinc-800">
          <div className="relative w-full max-w-md">
            <IoIosSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
            <Input 
              placeholder="Rechercher un contrat ou client..." 
              className="pl-10 bg-zinc-800/50 border-zinc-700 text-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <table className="w-full">
          <thead className="bg-zinc-800/50 text-gray-400 text-xs uppercase">
            <tr>
              <th className="p-4 text-left font-medium">ID / Client</th>
              <th className="p-4 text-left font-medium">Type</th>
              <th className="p-4 text-left font-medium">Montant</th>
              <th className="p-4 text-left font-medium">Échéance</th>
              <th className="p-4 text-left font-medium">Statut</th>
              <th className="p-4 text-right font-medium">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {filteredContracts.map((c) => (
              <tr key={c.id} className="hover:bg-zinc-800/30 transition-colors">
                <td className="p-4">
                  <div className="text-[10px] text-gray-500 font-mono">{c.id}</div>
                  <div className="font-semibold text-emerald-400">{c.clientName}</div>
                </td>
                <td className="p-4 text-sm">{c.type}</td>
                <td className="p-4 font-bold">{c.montant.toLocaleString()} FCFA</td>
                <td className="p-4 text-sm text-gray-400">{c.dateFin}</td>
                <td className="p-4">
                  <Badge className={
                    c.statut === "Actif" ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : 
                    c.statut === "En attente" ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20" :
                    "bg-red-500/10 text-red-500 border-red-500/20"
                  }>
                    {c.statut}
                  </Badge>
                </td>
                <td className="p-4 text-right">
                  <Button 
                    variant="secondary" 
                    size="sm"
                    onClick={() => router.push(`/dashboard/contracts/${c.id}`)}
                  >
                    Gérer
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}