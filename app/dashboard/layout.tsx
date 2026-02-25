"use client"
import { useState } from "react";
import {Sidebar} from "./component/Sidebar";
import {Topbar} from "./component/Topbar";
export default function DashboardLayout({children,}:{children:React.ReactNode}){
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return(
        <section className="flex h-screen">
          {/* Sidebar Desktop (cachée sur mobile) */}
          <Sidebar className="hidden md:flex"/>

          {/* Sidebar Mobile (Overlay) */}
          {isSidebarOpen && (
            <div className="fixed inset-0 z-50 flex md:hidden">
              <div className="fixed inset-0 bg-black/50" onClick={() => setIsSidebarOpen(false)}></div>
              <Sidebar className="relative z-10 h-full" onLinkClick={() => setIsSidebarOpen(false)}/>
            </div>
          )}

          <div className="flex-1 flex flex-col">
         {/**topbar  */}
         <Topbar title="Dashboard" onMenuClick={() => setIsSidebarOpen(true)}/>
         <main className="flex-1 overflow-y-auto p-4">
          {/**---------------logic des aside bar--------------------------- */}
          {children}
         </main>
         </div>
        </section>
    )
}