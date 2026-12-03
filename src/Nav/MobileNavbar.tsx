import { useState } from "react";
import { NavLink } from "react-router-dom";
import NavLinks from "./NavLinks";

type MobileNavbarProps = {
    isMobileMenuOpen: boolean,
    handleMobileNavToggle: () => void
}

const MobileNavbar = ({isMobileMenuOpen, handleMobileNavToggle}: MobileNavbarProps) => {

  return (
    <div>
        {/* mobile nav */}
        <div className={`flex flex-col space-y-3 p-6 bg-white transition-all duration-200 ease-in-out
            ${isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2' } 
            md:hidden`}>
            {NavLinks && (
                NavLinks.map((navItem)=>
                <NavLink key={navItem.title}
                to={navItem.link}
                onClick={handleMobileNavToggle}
                >{navItem.title}</NavLink>
                )
            )}
        </div>
    </div>
  )
}

export default MobileNavbar
