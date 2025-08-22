import React, { useState, useEffect } from 'react'
import { Menu, X, Eye } from 'lucide-react'
import { gsap } from 'gsap'
import logo from '../assets/RenuEyeCareLogo.gif'

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    useEffect(() => {
        function handleScroll() {
            setIsScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
    }, [])


    return (
        <header className={`fixed w-full z-50 transition-all duration-300 bg-white/10 backdrop-blur-3xl ${isScrolled ? 'shadow-lg' : 'backdrop-blur-sm'
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-4">
                    {/* Logo */}
                    <div className="flex items-center space-x-2 ">
                        {/* <div className="p-2 bg-[#009a9a] rounded-lg">
                            <Eye className="h-6 w-6 text-white" />
                        </div> */}
                        <div >
                            <img src="src/assets/RenuEyeCareLogo.gif" alt="logo" className="w-[8vw]" />
                            <p className="text-[0.88vw] mt-1 font-normal tracking-wide">EYE CARE CENTER</p>
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex space-x-10">
                        {[
                            { name: 'Home', id: 'home' },
                            { name: 'Health Information', id: 'about' },
                            { name: 'For Medical Professionals', id: 'services' },
                            { name: 'Testimonials', id: 'testimonials' },
                        ].map((item) => (
                            <button
                                key={item.name}
                                onClick={() => scrollToSection(item.id)}
                                className="nav-item  text-gray-600 hover:text-[#009a9a] font-medium transition-colors duration-200"
                            >
                                {item.name}
                            </button>
                        ))}
                    </nav>

                    {/* CTA Button */}
                    <button
                        onClick={() => scrollToSection('contact')}
                        className="hidden md:block border-1 border-[#009a9a] px-6 py-2 rounded-lg hover:bg-[#007a7a] transition-colors duration-200 font-medium hover:text-white"
                    >
                        Contact
                    </button>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden p-2 rounded-md text-gray-700"
                    >
                        {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t">
                        <nav className="px-4 py-6 space-y-4">
                            {[
                                { name: 'Home', id: 'home' },
                                { name: 'About', id: 'about' },
                                { name: 'Services', id: 'services' },
                                { name: 'Doctor', id: 'doctor' },
                                { name: 'Testimonials', id: 'testimonials' },
                                { name: 'Contact', id: 'contact' }
                            ].map((item) => (
                                <button
                                    key={item.name}
                                    onClick={() => scrollToSection(item.id)}
                                    className="block w-full text-left text-gray-700 hover:text-[#009a9a] font-medium py-2"
                                >
                                    {item.name}
                                </button>
                            ))}
                            <button
                                onClick={() => scrollToSection('contact')}
                                className="w-full bg-[#009a9a] text-white px-6 py-3 rounded-full hover:bg-[#007a7a] transition-colors duration-200 font-medium mt-4"
                            >
                                Book Appointment
                            </button>
                        </nav>
                    </div>
                )}
            </div>

        </header>
    )
}