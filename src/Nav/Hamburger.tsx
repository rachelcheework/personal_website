type HamburgerProps = {
    isMobileMenuOpen: boolean;
    handleMobileNavToggle: () => void;
}

const Hamburger = ({ isMobileMenuOpen, handleMobileNavToggle }: HamburgerProps) => {
    return (
        <button
            onClick={handleMobileNavToggle}
            className='relative z-70 h-10 w-10 flex flex-col justify-center items-center gap-2 cursor-pointer transition-all duration-200 ease-in-out origin-center focus:outline-none md:hidden'
        >
            <span
                className={`h-0.5 w-6 bg-gray-800 transition-all duration-500 transform ${isMobileMenuOpen ? "rotate-45 translate-y-1.25" : ""
                    }`}
            />
            <span
                className={`h-0.5 w-6 bg-gray-800 transition-all duration-500 transform ${isMobileMenuOpen ? "-rotate-45 -translate-y-1.25" : ""
                    }`}
            />
        </button>
    )
}

export default Hamburger
