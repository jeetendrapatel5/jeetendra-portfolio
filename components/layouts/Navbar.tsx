"use client"

import Link from 'next/link'
import GlassSurface from '@/components/ui/GlassSurface'

export default function Navbar() {
    return (
        <div className="absolute top-4 left-4 right-4 sm:top-6 sm:left-6 sm:right-6 z-50 mx-auto max-w-4xl">
            <GlassSurface
                width="100%"
                height="auto"
                displace={15}
                distortionScale={-150}
                redOffset={5}
                greenOffset={15}
                blueOffset={25}
                brightness={60}
                opacity={0.8}
                mixBlendMode="screen"
            >
                <div className="nav-main flex justify-between items-center w-full px-4 py-3 sm:px-6 sm:py-4 md:px-8 md:py-5 lg:py-3 xl:py-3">
                    <div className="left">
                        <h1 className="text-base sm:text-lg md:text-xl lg:text-2xl font-medium tracking-wide">Jeetendra</h1>
                    </div>
                    <div className="right flex gap-4 font-medium tracking-wide">
                        <Link href="#" className="text-sm sm:text-base md:text-lg hover:opacity-80 transition-opacity">
                            Projects
                        </Link>
                        <Link href="#" className="text-sm sm:text-base md:text-lg hover:opacity-80 transition-opacity">
                            Projects
                        </Link>
                    </div>
                </div>
            </GlassSurface>
        </div>
    )
}