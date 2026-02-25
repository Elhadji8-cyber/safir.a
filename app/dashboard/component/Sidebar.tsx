import Link from "next/link"
import { MdDashboard } from "react-icons/md";
import { IoIosPeople } from "react-icons/io";
import { HiOutlineNewspaper } from "react-icons/hi2";
import { MdOutlineAnalytics } from "react-icons/md";
import {
  LayoutDashboard,
  BarChart3,
  Users,
  FileText,
  RefreshCcw,
  Folder,
  Settings,
  LogOut,
} from "lucide-react"

interface SidebarProps {
  className?: string;
  onLinkClick?: () => void;
}

export function Sidebar({ className, onLinkClick }: SidebarProps) {
  return (
    <aside className={`w-64 bg-slate-900 text-slate-200 flex flex-col ${className || ''}`}>
      {/* Logo */}
      <div className="p-6 text-xl font-bold text-white">
        Safir
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 space-y-1">
        <NavItem href="/dashboard" icon={<LayoutDashboard size={18} />} onClick={onLinkClick}>
          Dashboard
        </NavItem>
        <NavItem href="/dashboard/clients" icon={<Users size={18} />} onClick={onLinkClick}>
          Clients
        </NavItem>
        <NavItem href="/dashboard/contracts" icon={<FileText size={18} />} onClick={onLinkClick}>
         Contrats
        </NavItem>
        <NavItem href="/dashboard/analytics" icon={<BarChart3 size={18} />} onClick={onLinkClick}>
           Analyse
        </NavItem>
        <NavItem href="/dashboard/rennouvellement" icon={<RefreshCcw size={18} />} onClick={onLinkClick}>
          Renouvellements
        </NavItem>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-800 space-y-1">
        <NavItem href="/dashboard/settings" icon={<Settings size={18} />} onClick={onLinkClick}>
          Paramètres
        </NavItem>
        <button className="flex items-center gap-3 px-3 py-2 text-sm text-red-400 hover:bg-slate-800 rounded">
          <LogOut size={18} /> Déconnexion
        </button>
      </div>
    </aside>
  )
}

function NavItem({ href, icon, children, onClick }: any) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="flex items-center gap-3 px-3 py-2 rounded hover:bg-slate-800 text-sm"
    >
      {icon}
      {children}
    </Link>
  )
}
