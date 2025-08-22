import React from 'react'
import { Circle } from 'lucide-react'

const Card = ({ id, icon: Icon, title, description, features, color, iconColor, ctaText }) => {

    // Check if any feature in the array contains HTML.
    // This assumes the entire list should change its layout if even one item is an HTML string.
    const isHtmlList = features.some(feature => feature.includes('<'))

    return (
        <div className={`flex flex-col rounded-xl border p-6 shadow-2xl ${color}`}>
            <div className={`flex items-center space-x-4 mb-4`}>
                <div className={`rounded-full p-2 ${iconColor} bg-white border border-current`}>
                    <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-md font-semibold text-slate-600">{title}</h3>
            </div>
            <p className="text-lg tracking-wide text-gray-600 mb-6" dangerouslySetInnerHTML={{ __html: description }}></p>

            {/* Conditional grid layout based on whether the list contains HTML */}
            <ul className={`grid gap-y-2 text-sm text-gray-700 mb-6 ${isHtmlList ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4' : 'grid-cols-1 md:grid-cols-2'}`}>
                {features.map((feature, index) => {
                    // Check for HTML on each individual feature string
                    const isHtml = feature.includes('<')

                    return (
                        <li
                            key={index}
                            className={`flex space-x-2 ${!isHtml ? 'items-center' : 'col-span-1'}`}
                        >
                            {/* Conditionally render the SVG for non-HTML features */}
                            {!isHtml && (
                                <svg width="20" height="20" xmlns="http://www.w3.org/2000/svg" className="mr-2">
                                    <circle cx="10" cy="10" r="5" fill="#009a9a" />
                                </svg>
                            )}

                            {/* Render the content */}
                            <div dangerouslySetInnerHTML={{ __html: feature }} />
                        </li>
                    )
                })}
            </ul>

            <div className="mt-auto">
                <a
                    href="#"
                    className={`inline-flex items-center rounded-lg px-4 py-2 font-medium transition-colors duration-200 ${iconColor} hover:underline`}
                >
                    {ctaText}
                </a>
            </div>
        </div>
    )
}

export default Card