import { useEffect } from 'react'
import { ArrowRight, Star, Users, Award, Earth } from 'lucide-react'
import { gsap } from 'gsap'


export default function Hero() {
    useEffect(() => {
        const tl = gsap.timeline()

    })

    const scrollToServices = () => {
        const element = document.getElementById('services')
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
        }
    }

    // New array of objects for video sources
    const videoSources = [
        { src: '/videos/video2.mp4' },
        { src: '/videos/vid.mp4' },
        { src: 'https://videos.pexels.com/video-files/6036690/6036690-sd_640_360_30fps.mp4' },
        { src: '/videos/video1.mp4' }
    ]

    return (
        <section id="home" className="relative min-h-[85vh] bg-gradient-to-br from-gray-50 to-white pt-40 overflow-hidden">
            {/* Background Pattern */}
            {/* <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                    backgroundImage: 'radial-gradient(circle at 1px 1px, #009a9a 1px, transparent 0)',
                    backgroundSize: '40px 40px'
                }}></div>
            </div> */}

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div className="space-y-8">
                        <div>
                            <h1 className="text-6xl lg:text-6xl font-bold text-slate-700 leading-tight">
                                Your Vision,
                                <span className="text-[#009a9a] block">Our Expertise</span>
                            </h1>
                            <p className="text-xl text-gray-600 mt-6 leading-relaxed">
                                <strong>"Our mission is simple: to serve for vision with passion and precision.</strong> Experience world-class eye care with cutting-edge technology and compassionate service.<br />Delivering quality care to our patients since <strong>May 2025</strong>
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <button
                                onClick={scrollToServices}
                                className="group bg-[#009a9a] text-white px-8 py-4 rounded-lg hover:bg-[#007a7a] transition-all duration-300 font-semibold text-lg flex items-center justify-center space-x-2"
                            >
                                <span>Explore Services</span>
                                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
                            </button>
                            <button
                                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                                className="border-2 border-[#009a9a] text-[#009a9a] px-8 py-4 rounded-lg hover:bg-[#009a9a] hover:text-white transition-all duration-300 font-semibold text-lg"
                            >
                                Book Consultation
                            </button>
                        </div>

                        {/* Trust Indicators */}
                        <div className="flex items-center space-x-6 pt-8">
                            <div className="flex items-center space-x-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <Star key={star} className="h-5 w-5 text-yellow-400 fill-current" />
                                ))}
                                <span className="ml-2 text-gray-700 font-medium">4.9/5 Patient Rating</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Content - Videos from object */}
                    <div className="relative">
                        <div className="grid grid-cols-2 gap-4">
                            {videoSources.map((video, index) => (
                                <div key={index} className="bg-white p-2 rounded-xl shadow-xl border  border-gray-100">
                                    <video
                                        src={video.src}
                                        autoPlay
                                        loop
                                        muted
                                        playsInline
                                        className="bg-cover h-full rounded-lg  duration-300 ease-in-out">
                                    </video>
                                </div>
                            ))}
                        </div>

                        {/* Background decoration */}
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#009a9a]/10 rounded-full blur-2xl"></div>
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#009a9a]/5 rounded-full blur-2xl"></div>
                    </div>
                </div>

                {/* Newsbar */}
                {/* <div className="news-bar w-full bg-gradient-to-r mt-10 from-[#009a9a]/40 h-fit text-center flex justify-between overflow-hidden px-10 py-1 rounded-md">
                    <p className="text-blue-800 underline ">News Letter</p>
                    <p className="text-blue-800 underline ">News Letter</p>
                    <p className="text-blue-800 underline ">News Letter</p>
                    <p className="text-blue-800 underline ">News Letter</p>
                </div> */}
            </div>
        </section>
    )
}