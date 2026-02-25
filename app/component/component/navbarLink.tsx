import Link from "next/link"

export const NavbarLink =  function(){
   return(
        <ul className="hidden lg:flex gap-6 text-sm  text-black w-full justify-center items-center">
        <li> <Link href="/" className="hover:text-green-500 transition-all duration-300">Fonctionnalités</Link></li>
        <li> <Link href="" className="hover:text-green-500 transition-all duration-300">Témoignages</Link></li>
        <li> <Link href="/" className="hover:text-green-500 transition-all duration-300">Tarifs</Link></li>
        <li> <Link href="/" className="hover:text-green-500 transition-all duration-300">Contact</Link></li>
        </ul>
)}