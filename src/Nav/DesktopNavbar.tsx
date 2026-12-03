import NavLinks from "./NavLinks"
import { NavLink } from "react-router-dom"

const DesktopNavbar = () => {


    return (
        <div className="">
            {/* desktop navbar */}
            <div className="hidden md:flex gap-12 justify-end items-center">
                {NavLinks && NavLinks.map((navItem) => (
                    <NavLink 
                    key={navItem.title}
                    className={({isActive}) =>       
                        `${isActive ? 'bg-blue-200' : 'hover:bg-blue-200'}`       
                    }
                    to={navItem.link}>
                        {navItem.title}</NavLink>
                )
                )}
            </div>

        </div>
    )
}

export default DesktopNavbar
