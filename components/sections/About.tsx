"use client"

import Image from "next/image"
import { Button } from "../ui/button"

export default function About() {
    return (
        <div className="relative flex w-auto px-15 h-screen my-20">
            <div className="about-left w-230 mt-25 z-30 mix-blend-difference text-white flex items-center leading-tight tracking-tight [word-spacing:0.2em] flex-col items-start">
                <h1 className="text-[50px]">I’m Jeetendra Patel a Full-Stack Developer who builds fast, scalable, and immersive digital experiences where creativity meets engineering precision. While most developers focus on writing code, I focus on solving real business problems with smart, high-impact solutions.</h1>
                    <div className="button-div">
                        <Button variant="secondary" size="mySize" className="font-medium mt-5">About Me</Button>
                    </div>
            </div>
            <div className="about-right my-10 mx-15 absolute right-0 top-1/2 z-10 w-[500px] h-[550px] -translate-y-1/2 pointer-events-none"
        aria-hidden="true">
                <Image
                    src="/images/profilepicture.png"
                    alt="Profile"
                    fill
                    className="object-cover absolute rounded-4xl shadow-lg"
                />
            </div>
        </div>
    )
}