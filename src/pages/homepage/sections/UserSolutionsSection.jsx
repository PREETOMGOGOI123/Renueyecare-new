import React from 'react'
import { Shield } from 'lucide-react'
import UserSolutions from '../../../components/UserSolutions'
import FullWidthCard from '../../../components/ui/FullWidthCard'


export default function UserSolutionsSection() {
    return (
        <section id="about" className="py-18">

            <p className="w-fit mx-auto border-1 border-[#009a9a] py-2 px-5 rounded-xl text-[#009a9a] font-bold flex gap-2 mb-10 shadow-2xl"><Shield />Personalized Care Solutions</p>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8  bg-[#009a9a]/10 py-20 mb-16 shadow-lg ">
                <div className=" mb-8 text-center">
                    <h2 className="text-5xl font-bold text-slate-600 mb-4"><span>How Can We </span><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#009a9a] to-[#00b6b6]">Help You Today?</span></h2>
                    <p className="max-w-3xl text-xl text-center text-gray-600 mx-auto">
                        Building on over three decades of experience, we combine time-tested expertise with the most modern technology to accurately identify and treat the common eye diseases in our community.
                    </p>

                </div>

                {/* <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
                    <div className="">
                        <div className="bg-gradient-to-br from-[#009a9a]/10 to-[#009a9a]/5 p-8 rounded-2xl">
                            <img
                                src="https://images.pexels.com/photos/5752220/pexels-photo-5752220.jpeg?auto=compress&cs=tinysrgb&w=800"
                                alt="Modern eye care facility"
                                className="w-full h-80 object-cover rounded-xl shadow-lg"
                            />
                        </div>
                    </div>

                    <div className="space-y-6 ">
                        <h3 className="text-3xl font-bold text-gray-900">
                            Leading Eye Care Excellence in the Region
                        </h3>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            Our institute stands as a beacon of hope for patients seeking the finest eye care.
                            We've pioneered numerous advanced treatments and brought cutting-edge technology
                            to our region, making world-class eye care accessible to everyone.
                        </p>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            From routine check-ups to complex surgical procedures, our commitment to excellence
                            has earned us the trust of over 50,000 patients and recognition as the region's
                            premier eye care destination.
                        </p>

                    </div>
                </div> */}

                {/* Values Grid */}
                <FullWidthCard />
            </div>
            <UserSolutions />
        </section >
    )
}