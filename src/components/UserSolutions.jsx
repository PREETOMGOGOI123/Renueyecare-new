import React from 'react'
import Card from './ui/Card' // Assuming Card.jsx is in the same directory
import { Heart, Laptop, Users, EyeOff } from 'lucide-react' // Assuming you have lucide-react installed

const solutions = [

    // {
    //     id: 2,
    //     icon: Heart,
    //     title: "Affordable Eye Care & Community Services",
    //     description: "Simple, accessible eye care with government health scheme support. Clear directions and easy-to-understand information in your language.",
    //     features: ["Assamese Language Support", "Community Eye Camps", "Affordable Treatments"],
    //     color: "bg-red-200 border-red-200",
    //     iconColor: "text-red-600",
    //     // ctaText: "Learn About Our Services"
    // },
    {
        id: 3,
        icon: Laptop,
        title: "Modern Solutions for a Digital World",
        description: "Quick online booking and cutting-edge treatments including LASIK/PRK surgery and specialized lenses for computer users.",
        features: ["LASIK/PRK Surgery", "Computer Vision Solutions", "Latest Technology"],
        color: "bg-blue-50 border-blue-200",
        iconColor: "text-blue-600",
        // ctaText: "Book Online Now"
    },

    {
        id: 4,
        icon: Users,
        title: "Maintaining Vision for Life",
        description: "Expert care for age-related vision concerns with proven experience in cataract surgery and glaucoma management.",
        features: ["Cataract Surgery", "Glaucoma Management", "Senior Care Specialists", "Retinal Detachment Surgery", "Corneal Transplant", "Trabeculectomy", "Scleral Buckling", "Photodynamic Therapy", "Lensectomy", "Iridectomy"],
        color: "bg-purple-50 border-purple-200",
        iconColor: "text-purple-600",
        // ctaText: "Expert Consultation"
    },

]

export default function UserSolutionsSection() {
    // Separate the first card from the rest
    // const firstSolution = solutions[0]
    // const otherSolutions = solutions.slice(1)

    return (
        <>
            <div className="container mx-auto py-2 max-w-7xl">
                {/* Remaining cards rendered in a two-column grid */}

                < div className="grid grid-cols-1 md:grid-cols-2 gap-6 " >
                    {
                        solutions.map((solution) => (
                            <Card
                                key={solution.id}
                                icon={solution.icon}
                                title={solution.title}
                                description={solution.description}
                                features={solution.features}
                                color={solution.color}
                                iconColor={solution.iconColor}
                                ctaText={solution.ctaText}
                            />
                        ))
                    }
                </div >
            </div>
        </>
    )
}

