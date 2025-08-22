import React from 'react'
import { EyeOff } from 'lucide-react'

const FullWidthCard = () => {
    const solutions = [
        {
            id: 1,
            icon: EyeOff,
            description: "<span class=' text-slate-700 text-md'>Are you experiencing one of these common eye issues? Click(👆) on the symptom below to learn more about the potential problem..</span>",
            features: [
                {
                    text: 'Blurry vision for distant objects.',
                    img: '/images/user-problems/BluryVisionDistantObect.png',
                },
                {
                    text: 'Blurry vision for close-up objects.',
                    img: 'images/user-problems/BluryVisonCloseObject.png',
                },
                {
                    text: 'Blurry or distorted vision at any distance.',
                    img: '/images/user-problems/BluryVisonAnyDistance.png',
                },
                {
                    text: 'One eye may turn inward, outward, upward, or downward.',
                    img: '/images/user-problems/eyeInward.png',
                },
                {
                    text: 'Pink Eye',
                    img: '/images/user-problems/PinkEye.png',
                },
                {
                    text: 'watery eyes, and sometimes a sticky discharge.',
                    img: '/images/user-problems/StickyDischarge.png',
                },
                {
                    text: 'Both eyelids droop lower than normal.',
                    img: '/images/user-problems/DroopyEyelid.png',
                },
                {
                    text: 'Red lump on the eyelid',
                    img: '/images/user-problems/RedLump.png',
                },
                {
                    text: 'Vision loss',
                    img: '/images/user-problems/VisionLoss.png',
                },
            ],
            color: "bg-slate-100 border-[#F5F0EB]",
            iconColor: "text-[#F5F0EB]",
        },
    ]

    return (
        <div className="flex flex-col items-center justify-center p-8">
            {solutions.map((solution) => (
                <div
                    key={solution.id}
                    className={`flex flex-col rounded-xl border p-6 shadow-sm w-full place-items-center ${solution.color}`}
                >
                    <h3 className="text-[#009a9a] w-full mb-6 text-sm ">Common Eye Conditions</h3>
                    <p className="text-lg tracking-wide text-gray-600 mb-8  text-left w-full" dangerouslySetInnerHTML={{ __html: solution.description }}></p>
                    <div className="flex flex-wrap justify-between ">
                        {solution.features.map((feature, index) => (
                            <a
                                key={index}
                                href="#"
                                className="border-[#009a9a]/10 border-12  px-8 h-80 w-80 rounded-md py-4 text-sm font-semibold tracking-widest text-[#009a9a] inline-block duration-500 mb-4 relative ease-in-out overflow-hidden group"

                            >
                                <img src={feature.img} className="absolute inset-0 h-full w-full group-hover:scale-125  rounded-lg duration-500" />
                                <span className="absolute inset-0 bg-black/30 opacity-50 rounded-md"></span>
                                <div className="absolute bottom-0 text-sm text-white z-10 uppercase bg-[#009a9a] h-18 w-full px-5 my-auto flex items-center left-0 overflow-auto">{feature.text}</div>
                            </a>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    )
}

export default FullWidthCard