import { Badge } from "@/components/ui/badge"

export default function Techstack() {

    const techStack = [
        {
            title: "Languages & Frameworks",
            skills: ["TypeScript", "JavaScript", "Next.js", "React", "Node.js", "Express.js"],
        },
        {
            title: "Styling & Scripting",
            skills: ["HTML", "CSS", "Tailwind CSS", "ShadCN UI", "MUI", "Bootstrap"],
        },
        {
            title: "Databases & States",
            skills: ["MongoDB", "PostgreSQL", "React Query", "Redis"],
        },
        {
            title: "3D & Graphics",
            skills: ["Three.js", "GSAP"],
        },
    ];

    return (
        <div className="flex h-screen w-auto items-center flex-col">
            <div className="techstack-heading pt-10 flex items-center flex-col">
                <h1 className="text-3xl font-semibold">Technology Arsenal</h1>
                <p className="text-2xl font-medium pt-5">The Technical Arsenal Behind Your Success</p>
            </div>
            <div className="techstack-main mt-20 grid grid-cols-1 md:grid-cols-2 gap-x-32 gap-y-16 max-w-5xl">
                {techStack.map((category, index) => (
                    <div key={index} className="space-y-10 flex flex-col items-center">
                        <h2 className="font-semibold text-xl">{category.title}</h2>
                        <div className="flex flex-wrap gap-4">
                            {category.skills.map((skill, skillIndex) => (
                                <Badge key={skillIndex} variant="default" className="px-4 py-2 text-sm bg-neutral-700">{skill}</Badge>
                            ))}
                        </div>
                    </div>
                ))};
            </div>
        </div>
    )
} 
