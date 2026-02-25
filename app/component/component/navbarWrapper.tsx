//-----importation des component-----
"use client"
import {useEffect, useState } from "react";
import {MobileNavbar} from "./mobileNavbar";
import {DesktopNavbar} from "./desktopNavbar";

export const NavbarWrapper = function(){
    const [isMobile, setIsMobile] = useState(false);
  //-----la logique du fonctionement nabar---------

  useEffect(() => {
    const check = function(){setIsMobile(window.innerWidth < 1024); check()};
    window.addEventListener("resize", check);
    return function(){window.removeEventListener("resize", check)}
  }, []);

  return isMobile ? <div><MobileNavbar/></div> : <div className="w-full lg:w-400"><DesktopNavbar/></div>;

}