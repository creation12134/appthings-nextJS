"use client"

import { useState, useEffect } from "react";
import NavMenu from "./NavMenu";
import { usePathname } from 'next/navigation'

const NavMenuDiv = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname()

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    useEffect(() => {
      // hide sidebar on path change
      setIsMenuOpen(false)
    }, [pathname])

    return (
        <div>
            <button className="NavMenuBtn reset-button" aria-expanded={isMenuOpen} aria-label="Navigation menu" aria-controls="burger-menu-networkbar" onClick={toggleMenu}>
                <span className="IconSpan">
                    <svg className="IconSvg" width="0" height="0" viewBox="0 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink">
                        <path fill="currentColor" fillRule="evenodd" d="M2 4h20v3H2V4zm0 14h20v3H2v-3zm20-7H2v3h20v-3z" clipRule="evenodd"></path>
                    </svg>
                </span>
            </button>
            {isMenuOpen && <NavMenu />}
        </div>
    );
};

export default NavMenuDiv;