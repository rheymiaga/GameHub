import { FloatingStars } from "../../../Anims/FloatingStars/FloatingStars"
import { ShootingStars } from "../../../Anims/ShootingStars/ShootingStars"
import { useNavigate } from "react-router-dom"
import { useState } from "react"
import './AboutPage.css'


import { AboutData, techStack } from "./AboutData"
import { FadeUp } from "../../../../utils/FadeUp"
export const AboutPage = () => {
    const navigate = useNavigate()
    const [hoveredCard, setHoveredCard] = useState<number | null>(null)

    return (
        <div className="flex-5">
            {/* Hero Section with Black Hole */}
            <section className="min-h-screen bg-gray-950 w-full p-4 overflow-hidden relative flex flex-col items-center justify-center">
                <div className="absolute -left-30 -top-32 w-92 h-96">
                    <div className="absolute inset-0 bg-purple-900 rounded-full blur-xl opacity-5 animate-ping"></div>
                    <div className="absolute inset-0 bg-gray-950 rounded-full blur-lg opacity-10 "></div>
                    <div className="absolute inset-0 bg-black rounded-full blur-lg opacity-5 animate-pulse"></div>
                    <div className="absolute inset-2 opacity-20 bg-black rounded-full animate-spin" style={{ animationDuration: '4s' }}></div>
                    <div className="absolute inset-2 bg-linear-to-br from-transparent via-purple-800/60 opacity-20 to-gray-950 rounded-full animate-ping" style={{ animationDuration: '8s', animationDirection: 'reverse' }}></div>
                    <div className="absolute inset-0 bg-linear-to-br from-transparent via-purple-500/60 opacity-20 to-gray-950 rounded-full animate-ping" style={{ animationDuration: '16s', animationDirection: 'reverse' }}></div>

                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-80 h-72 flex items-center justify-center relative rounded-full shadow-xl shadow-purple-950 bg-linear-to-r from-black/50 via-black/70 animate-spin duration-1000 transition-all to-black/20">
                            <span className='absolute w-11 h-12 shadow-sm shadow-purple-950 bg-black border border-purple-100/10 rounded-full opacity-100 brightness-200 animate-spin duration-500 transition-all '></span>
                            <span className='absolute w-12 h-11 shadow-sm shadow-purple-400 bg-purple-950/5 border border-purple-900/5 rounded-full opacity-100 brightness-200 animate-spin duration-500 transition-all ' style={{ animationDuration: '16s', animationDirection: 'reverse' }}></span>
                            <span className='absolute w-20 h-20 bg-purple-950/20 border rounded-full opacity-40 brightness-200 animate-ping duration-500 transition-all '></span>
                        </div>
                    </div>
                </div>


                <div className="relative z-10 text-center">
                    <FadeUp duration={1}>
                        <h1 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-linear-to-r from-cyan-400 via-purple-400 to-pink-400
                     mb-4 tracking-wider drop-shadow-lg">
                            ⟨ About ⟩
                        </h1>
                    </FadeUp>
                    <FadeUp duration={1} delay={0.3}>
                        <p className="text-purple-300/80 text-lg font-mono tracking-widest mb-4">
                            &gt; YOUR ULTIMATE GAMING DESTINATION
                        </p>
                    </FadeUp>
                    <FadeUp duration={0.6} delay={0.6}>
                        <div className="text-center mt-20 animate-pulse transition-all duration-300">
                            <div className="inline-flex flex-row items-center gap-4 bg-gray-900/40 backdrop-blur-sm border border-purple-500/30 rounded-lg px-8 py-8 hover:border-purple-400/80 transition-all duration-300">
                                <div className="flex gap-2">
                                    {[0, 1, 2, 3, 4].map((i) => (
                                        <div
                                            key={i}
                                            className="w-2 bg-linear-to-t from-cyan-400 to-purple-400 rounded-full shadow-lg shadow-purple-500"
                                            style={{
                                                height: `${20 + i * 12}px`,
                                                animation: `loadingBar 2.2s ease-in-out infinite`,
                                                animationDelay: `${i * 0.3}s`,
                                            }}
                                        ></div>
                                    ))}
                                </div>
                                <div>
                                    <p className="text-purple-300 font-mono text-sm tracking-widest mb-2">
                                        Explore Games?
                                    </p>
                                    <button
                                        onClick={() => navigate('/games')}
                                        className="px-6 py-2 bg-linear-to-r cursor-pointer  from-cyan-500 to-purple-500 text-white font-bold rounded-lg hover:shadow-xl hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105 text-sm"
                                    >
                                        START GAMING
                                    </button>
                                </div>
                            </div>
                        </div>
                    </FadeUp>
                </div>

                <FloatingStars />
                <ShootingStars />
            </section>

            {/* About Game Hub Section */}
            <section className="min-h-screen bg-gray-950 w-full p-8 overflow-hidden relative">
                <div className="max-w-6xl mx-auto">
                    {/* Section Header with Scanner */}
                    <FadeUp duration={1} delay={1.2}>
                        <div className="mb-16 text-center">
                            <div className="w-full max-w-2xl mx-auto h-24 border items-center flex border-purple-500/50 rounded-lg relative overflow-hidden bg-gray-900/50 backdrop-blur-sm mb-8 cursor-pointer group">
                                <div className="absolute inset-0 bg-linear-to-r from-transparent via-purple-400/40 to-transparent animate-pulse" style={{ animation: 'scan 2s ease-in-out infinite' }}></div>
                                <div className="absolute top-1/4 left-0 right-0 h-px bg-linear-to-r from-transparent via-purple-500 to-transparent"></div>
                                <div className="absolute top-1/2 left-0 right-0 h-px bg-linear-to-r from-transparent via-purple-400 to-transparent opacity-60"></div>
                                <div className="absolute bottom-1/4 left-0 right-0 h-px bg-linear-to-r from-transparent via-purple-500/50 to-transparent"></div>
                                <div className="absolute inset-0 group-hover:bg-purple-500/10 transition-all duration-300"></div>
                                <h2 className="absolute w-full text-3xl font-bold justify-self-center text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-purple-400 font-mono tracking-widest mb-2">
                                    SYSTEM ANALYSIS

                                </h2>
                                <p className="absolute justify-self-center w-full top-2/3 text-purple-400/60 font-mono text-sm">
                                    [ SCANNING GAME SUITE CAPABILITIES ]
                                </p>

                            </div>
                            <div className="absolute items-center justify-center flex left-0 top-0 animate-pulse transition-all duration-300 w-40 h-40 md:w-52 md:h-52 bg-linear-to-br from-transparent via-cyan-400/5 to-cyan-300/5 rounded-full">
                            </div>

                            <div className="absolute left-24 md:left-32 top-32 animate-pulse transition-all duration-300 md:top-44 w-18 h-18 md:w-24 md:h-24 bg-linear-to-br from-transparent via-cyan-400/5 to-cyan-300/5 rounded-full"></div>
                            <div className="absolute items-center justify-center flex right-1/4 md:right-1/2 md:bottom-1/4 bottom-1/5 animate-pulse transition-all duration-300 w-32 h-32 md:w-52 md:h-52 bg-linear-to-br from-transparent via-cyan-400/5 to-cyan-300/5 rounded-full">
                            </div>
                        </div>
                    </FadeUp>


                    {/* Game Features Cards Grid */}
                    <FadeUp duration={1} delay={1}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                            {AboutData.map((item) => (
                                <div
                                    key={item.id}
                                    className="group relative cursor-pointer"
                                    onMouseEnter={() => setHoveredCard(item.id)}
                                    onMouseLeave={() => setHoveredCard(null)}
                                >
                                    {/* Card Border Glow */}
                                    <div className={`absolute inset-0 bg-linear-to-r ${item.color} rounded-xl blur-xl opacity-0 group-hover:opacity-40 transition-all duration-500`}></div>

                                    {/* Card */}
                                    <div className="relative bg-gray-900/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-8 group-hover:border-purple-400/80 transition-all duration-500 overflow-hidden h-full">
                                        {/* Animated Border Accent */}
                                        <div className="absolute top-0 left-0 w-0 h-1 bg-linear-to-r from-purple-500 to-transparent group-hover:w-full transition-all duration-500"></div>
                                        <div className="absolute right-0 top-0 w-1 h-0 bg-linear-to-b from-purple-500 to-transparent group-hover:h-full transition-all duration-500"></div>
                                        <div className="absolute bottom-0 right-0 w-0 h-1 bg-linear-to-l from-purple-500 to-transparent group-hover:w-full transition-all duration-500"></div>
                                        <div className="absolute left-0 bottom-0 w-1 h-0 bg-linear-to-t from-purple-500 to-transparent group-hover:h-full transition-all duration-500"></div>

                                        {/* Icon */}
                                        <div className="text-5xl mb-4 transform group-hover:scale-100 group-hover:rotate-4 transition-all duration-300">
                                            {item.icon}
                                        </div>

                                        {/* Content */}
                                        <h3 className="text-xl font-bold text-purple-100 mb-3 group-hover:text-cyan-300 transition-colors">
                                            {item.title}
                                        </h3>
                                        <p className="text-purple-300/70 leading-relaxed text-sm mb-4">
                                            {item.description}
                                        </p>

                                        {/* Stats Badge */}
                                        <div className="inline-block px-3 py-1 bg-purple-500/20 border border-purple-500/50 rounded-full text-xs text-purple-300 font-mono">
                                            {item.stats}
                                        </div>

                                        {/* Interactive Dots */}
                                        <div className="mt-6 flex gap-1">
                                            {[0, 1, 2].map((i) => (
                                                <div
                                                    key={i}
                                                    className="w-2 h-2 bg-purple-400 rounded-full transform"
                                                    style={{
                                                        animation: hoveredCard === item.id ? `pulse 1s ease-in-out infinite, float 3s ease-in-out infinite` : `pulse 2s ease-in-out infinite`,
                                                        animationDelay: `${i * 0.2}s`,
                                                    }}
                                                ></div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </FadeUp>
                    {/* Tech Stack Section */}
                    <div className="mb-16">
                        <div className="text-center mb-8">
                            <h3 className="text-2xl font-bold text-purple-100 font-mono tracking-wider mb-2">
                                BUILT WITH
                            </h3>
                            <p className="text-purple-400/60 font-mono text-sm">
                                [ MODERN TECHNOLOGIES ]
                            </p>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {techStack.map((tech, idx) => (
                                <div
                                    key={idx}
                                    className="group relative cursor-pointer"
                                    style={{
                                        animation: `float 3s ease-in-out infinite`,
                                        animationDelay: `${idx * 0.3}s`
                                    }}
                                >
                                    <div className="absolute inset-0 bg-linear-to-r from-cyan-500/30 to-purple-500/30 rounded-lg blur-lg opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                                    <div className="relative bg-gray-900/50 border border-purple-500/30 rounded-lg p-4 text-center group-hover:border-cyan-400/80 transition-all duration-300 transform group-hover:scale-105">
                                        <div className="text-3xl mb-2 transform text-purple-600/90 group-hover:scale-108 transition-transform duration-300">
                                            {tech.emoji}
                                        </div>
                                        <p className="text-purple-300 font-mono text-sm font-bold">
                                            {tech.name}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>


            </section>
        </div>
    )
}

