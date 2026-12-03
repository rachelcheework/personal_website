import { Outlet, Link } from 'react-router-dom'
import Navbar from './DesktopNavbar'
import { useState } from 'react';
import Hamburger from './Hamburger';
import DesktopNavbar from './DesktopNavbar';
import MobileNavbar from './MobileNavbar';

const NavLayout = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleMobileNavToggle = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };
    return (
        <div className="flex h-dvh overflow-hidden">
            <div className="flex-1 overflow-y-auto">
                <div className="min-h-screen flex flex-col">
                    <div className="relative">
                        {/* top bar */}
                        <div className='flex justify-center px-6 py-5 z-50 gap-6 border-b items-center relative min-h-8 
                    lg:h-16'>

                            {/* name/title + desktop navbar */}
                            <div className="max-w-[1800px] w-full flex justify-between items-center gap-6 relative">

                                {/* name/title */}
                                <div className="flex items-center">
                                    <Link to="/" className="flex flex-col sm:flex-row sm:inline-flex sm:gap-4 gap-0 cursor-pointer focus:outline-none">
                                        <h5 className='font-medium'>Rachel Chee</h5>
                                        <h5>Frontend/Tester</h5>
                                    </Link>
                                </div>

                                {/* desktop navbar */}
                                <DesktopNavbar />

                                {/* hamburger */}
                                <Hamburger isMobileMenuOpen={isMobileMenuOpen} handleMobileNavToggle={handleMobileNavToggle} />
                            </div>
                        </div>
                        <div className="absolute top-full w-full z-100">
                            <MobileNavbar isMobileMenuOpen={isMobileMenuOpen} handleMobileNavToggle={handleMobileNavToggle} />
                        </div>
                    </div>

                    {/* other pages */}
                    <div className="flex-1 mx-6 my-3">
                        <Outlet />
                    </div>
                </div>

            </div>

        </div>

    )
}

export default NavLayout
