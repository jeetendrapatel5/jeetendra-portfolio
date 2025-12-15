"use client";

import { useState } from "react";
import StaggeredMenu from "@/components/ui/StaggeredMenu";
import Image from "next/image";

export default function Staggernavbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const menuItems = [
        { label: "Home", ariaLabel: "Go to home page", link: "/" },
        { label: "About", ariaLabel: "Learn about us", link: "/about" },
        { label: "Services", ariaLabel: "View our services", link: "/services" },
        { label: "Contact", ariaLabel: "Get in touch", link: "/contact" }
    ];

    const socialItems = [
        { label: "Twitter", link: "https://twitter.com" },
        { label: "GitHub", link: "https://github.com" },
        { label: "LinkedIn", link: "https://linkedin.com" }
    ];

    return (
        <div
            style={{
                height: isMenuOpen ? "100vh" : "1px",
                background: "transparent"
            }}
        >

            <StaggeredMenu
                position="right"
                items={menuItems}
                socialItems={socialItems}
                displaySocials={true}
                displayItemNumbering={true}
                menuButtonColor="#1c1c1c"
                openMenuButtonColor="#1c1c1c"
                changeMenuColorOnOpen={true}
                colors={["#B19EEF", "#5227FF"]}
                logoUrl="/logo/logo.png"
                accentColor="#ff6b6b"
                onMenuOpen={() => setIsMenuOpen(false)}
                onMenuClose={() => setIsMenuOpen(false)}
                className="w-full overflow-hidden transition-all duration-500 ease-in-out"
            />
        </div>
    );
}
