import { Bell, Search, User, Menu } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function Topbar({ title, onMenuClick }: { title: string, onMenuClick?: () => void }) {
  return (
    <header className="h-16 bg-[#0f172a80] border-b px-6 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="md:hidden" onClick={onMenuClick}>
          <Menu size={24} />
        </Button>
        <h2 className="font-semibold text-lg text-white">{title}</h2>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden md:block">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Rechercher un client..."
            className="pl-8 w-56"
          />
        </div>

        <Button variant="ghost" size="icon" className="bg-white">
          <Bell size={20} />
        </Button>

        <Button variant="ghost" className="flex gap-2 bg-white">
          <User size={18} />
          Courtier
        </Button>
      </div>
    </header>
  )
}
