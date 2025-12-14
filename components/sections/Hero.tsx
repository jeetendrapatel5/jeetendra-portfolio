import { Button } from "../ui/button"

export default function Hero() {
    return (
        <div className="flex flex-col justify-center items-center h-screen w-auto text-center gap-8 mt-10">
            <h1 className="lg:text-6xl md:text-5xl text-4xl font-bold text-slate-800">Transform Your Digital Presence<br/> Into a Revenue Engine</h1>
            <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto">Full-stack developer turning complex business challenges into elegant, scalable solutions. Your project deserves more than code it deserves strategic execution.</p>
            <div className="flex gap-10">
                <Button size="mySize" className="font-medium tracking-wide">let's Build</Button>
                <Button size="mySize" variant="outline" className="font-medium tracking-wide">View Projects</Button>
            </div>
        </div>
    )
};