"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { IoIosSearch } from "react-icons/io"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { useRouter } from "next/navigation"

// Définition du type pour le Client
type Client = {
  id: string
  name: string
  email: string
  phone: string
  nb_contrats: number
}

export default function ClientsPage() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  
  // État pour la liste des clients (initialisée avec des données test)
  const [clients, setClients] = useState<Client[]>([
    { id: "1", name: "Moussa Diop", email: "moussa@gmail.com", phone: "771234567", nb_contrats: 2 },
    { id: "2", name: "Awa Ndiaye", email: "awa@gmail.com", phone: "781002030", nb_contrats: 1 }
  ])

  // État pour le formulaire
  const [form, setForm] = useState({ name: "", email: "", phone: "" })

  // Action : Ajouter un client
  const handleAddClient = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.phone) return

    const newClient: Client = {
      id: Date.now().toString(),
      name: form.name,
      email: form.email,
      phone: form.phone,
      nb_contrats: 0, // Un nouveau client commence avec 0 contrat
    }

    setClients([...clients, newClient])
    setForm({ name: "", email: "", phone: "" }) // Reset form
    setOpen(false) // Fermer le modal
  }

  // Action : Supprimer un client
  const deleteClient = (id: string) => {
    if (confirm("Voulez-vous vraiment supprimer ce client ?")) {
      setClients(clients.filter(c => c.id !== id))
    }
  }

  // Logique de recherche
  const filteredClients = clients.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.phone.includes(searchTerm)
  )

  return (
    <div className="p-6 space-y-6 bg-[#0a0a0a] min-h-screen text-white">
      {/* Header avec bouton d'ajout */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Clients</h1>
          <p className="text-gray-400">Gérez votre portefeuille client Safir.ai</p>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold">
              + Ajouter un client
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-zinc-900 text-white border-zinc-800">
            <DialogHeader>
              <DialogTitle>Nouveau Client</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddClient} className="space-y-4">
              <div className="space-y-2">
                <Label>Nom Complet</Label>
                <Input 
                  required
                  value={form.name}
                  onChange={(e) => setForm({...form, name: e.target.value})}
                  className="bg-zinc-800 border-zinc-700 focus:ring-emerald-500" 
                  placeholder="Ex: Moussa Diop" 
                />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input 
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({...form, email: e.target.value})}
                  className="bg-zinc-800 border-zinc-700" 
                  placeholder="moussa@gmail.com" 
                />
              </div>
              <div className="space-y-2">
                <Label>Téléphone</Label>
                <Input 
                  required
                  value={form.phone}
                  onChange={(e) => setForm({...form, phone: e.target.value})}
                  className="bg-zinc-800 border-zinc-700" 
                  placeholder="77XXXXXXX" 
                />
              </div>
              <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 mt-4 text-white">
                Enregistrer le client
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Barre de recherche et Tableau */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 overflow-hidden">
        <div className="p-4 border-b border-zinc-800">
          <div className="relative w-full max-w-md">
            <IoIosSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
            <Input 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Rechercher par nom ou numéro..." 
              className="pl-10 bg-zinc-800/50 border-zinc-700 text-white" 
            />
          </div>
        </div>

        <table className="w-full">
          <thead className="bg-zinc-800/50 text-gray-400 text-xs uppercase tracking-wider">
            <tr>
              <th className="p-4 text-left font-medium">Nom</th>
              <th className="p-4 text-left font-medium">Contact</th>
              <th className="p-4 text-left font-medium">Statut Contrats</th>
              <th className="p-4 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {filteredClients.map((client) => (
              <tr key={client.id} className="hover:bg-zinc-800/30 transition-colors group">
                <td className="p-4 font-semibold">{client.name}</td>
                <td className="p-4 text-sm text-gray-400">
                  <div className="text-white font-medium">{client.phone}</div>
                  <div className="text-xs">{client.email}</div>
                </td>
                <td className="p-4 text-sm">
                  <Badge className={client.nb_contrats > 0 ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : "bg-zinc-800 text-gray-500"}>
                    {client.nb_contrats} contrat{client.nb_contrats > 1 ? 's' : ''}
                  </Badge>
                </td>
                <td className="p-4 text-right">
                  <div className="flex justify-end gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="border-zinc-700 hover:bg-zinc-800"
                      onClick={() => router.push(`/dashboard/clients/${client.id}`)}
                    >
                      Détails
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => deleteClient(client.id)}
                      className="text-red-400 hover:text-white hover:bg-red-600"
                    >
                      Supprimer
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredClients.length === 0 && (
          <div className="p-10 text-center text-gray-500">
            Aucun client trouvé.
          </div>
        )}
      </div>
    </div>
  )
}