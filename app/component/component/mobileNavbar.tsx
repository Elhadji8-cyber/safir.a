//-----------importation des component----------
"use client"
import {useState} from "react"
import { NavLogo } from "./navLogo";
import MobileMenu from "./mobileMenu";
import Link from "next/link"
import { IoMdMenu } from "react-icons/io";
import { MdOutlineAccountCircle } from "react-icons/md";

export const MobileNavbar = function(){

 const [isopen , setIsopen] = useState(false)  
    return(
        <nav className="fixed top-0 left-0 right-0 z-50 bg-black px-4 py-3">
         <div className="flex justify-between items-center">
            <NavLogo />
            <div className="flex items-center gap-4">
              <button onClick={() => setIsopen(!isopen)}>
                <IoMdMenu className="text-white text-2xl" />
              </button>
              <MdOutlineAccountCircle className="text-white text-2xl" />
            </div>
            {isopen && <MobileMenu />}
         </div>
      </nav>  
    )
}