//------importation des component-----
import { NavLogo } from "./navLogo"
import {NavbarLink} from "./navbarLink"
import NavAction from "./navbarAction"
export const DesktopNavbar = function(){
    return(
        <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50
                    w-full max-w-7xl px-6 py-3
                    flex items-center justify-between gap-5 bg-white rounded-md">
            <NavLogo/>
            <NavbarLink/>
            <NavAction/>
        </nav>
    )
}