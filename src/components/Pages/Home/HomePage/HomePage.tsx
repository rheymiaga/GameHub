import { useNavigate } from "react-router-dom";
import { FadeUp } from "../../../../utils/FadeUp";
import { FaRocket, FaArrowRight, FaBook } from "react-icons/fa6";
import { FloatingStars } from "../../../Anims/FloatingStars/FloatingStars";
import '../../../../utils/FloatAnim.css'

import { AvailableGames } from "./AvailableGame/AvailableGame";
import { features } from "./HomeFeatures";

import { BiCodeBlock } from "react-icons/bi";
import { FloatingAsteroids } from "../../../Anims/FloatingAsteroid/FloatingAsteroid";
import { GiGamepad, GiLightBulb } from "react-icons/gi";
import { ShootingStars } from "../../../Anims/ShootingStars/ShootingStars";
import { SiCreatereactapp } from "react-icons/si";


export const HomePage = () => {
    const navigate = useNavigate();

    return (
        <div className="flex-5">
            <section className="min-h-screen bg-gray-950 w-full p-4 overflow-hidden">
                <FloatingStars />
                <ShootingStars />

                <FadeUp duration={1}>
                    <div className="w-full h-full rounded-2xl backdrop-blur-xs border-2 border-cyan-500/40 bg-linear-to-tr from-cyan-600/10 via-purple-900/15 to-slate-800/20 overflow-hidden">
                        {/* Animated background grid */}
                        <div className="fixed inset-0 opacity-5">
                            <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(139, 92, 246, 0.1) 25%, rgba(139, 92, 246, 0.1) 26%, transparent 27%, transparent 74%, rgba(139, 92, 246, 0.1) 75%, rgba(139, 92, 246, 0.1) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(139, 92, 246, 0.1) 25%, rgba(139, 92, 246, 0.1) 26%, transparent 27%, transparent 74%, rgba(139, 92, 246, 0.1) 75%, rgba(139, 92, 246, 0.1) 76%, transparent 77%, transparent)', backgroundSize: '50px 50px' }}></div>
                        </div>

                        <div className="relative w-full h-full text-slate-100">
                            {/* Hero Section */}

                            <div className="relative min-h-[70vh] w-full flex flex-col justify-center items-center text-center px-4 py-12">
                                <div className="z-10 absolute float-slow px-2">
                                    <FadeUp duration={0.8}>
                                        <h1 className="text-4xl  justify-self-center sm:text-5xl md:text-7xl font-black tracking-wider mb-4 bg-linear-to-r from-cyan-400 via-purple-400 to-pink-400 text-transparent bg-clip-text drop-shadow-lg">
                                            ⟨ GAME HUB ⟩
                                        </h1>
                                    </FadeUp>

                                    <FadeUp duration={0.8} delay={0.2}>
                                        <p className=" text-sm sm:text-xl w-full justify-self-center md:text-2xl text-purple-300 mb-2 font-semibold max-w-2xl">
                                            Welcome to an immersive world of futuristic gaming experiences
                                        </p>
                                    </FadeUp>

                                    <FadeUp duration={0.8} delay={0.4}>
                                        <p className=" justify-self-center text-xs sm:text-base  text-cyan-300/80 max-w-2xl font-medium">
                                            Discover and play a variety of games designed to entertain and challenge you.
                                        </p>
                                    </FadeUp>
                                </div>
                                <FloatingAsteroids />
                            </div>


                            {/* Border divider */}
                            <div className="border-t-2 border-cyan-500/30"></div>

                            {/* Games Grid Section */}
                            <div className="p-6 relative sm:p-8">

                                <div className="float-slow absolute top-0 right-2/3 w-52 h-52 from-cyan-600/5 via-slate-200/5 to-transparent bg-linear-to-tr rounded-full animate-pulse duration-300 transition-all"></div>
                                <div className="float-medium absolute top-1/2 left-1/2 w-42 h-42 from-cyan-600/5 via-slate-200/5 to-transparent bg-slate-500/5 rounded-full animate-pulse duration-300 transition-all"></div>
                                <div className="float-large absolute top-1/6 right-1/3 w-34 h-34 from-cyan-600/5 via-slate-200/5 to-transparent bg-linear-to-tr rounded-full animate-pulse duration-300 transition-all"></div>
                                <div className="float-slow absolute top-0 right-2/3 w-60 h-60 from-cyan-600/5 via-slate-200/5 to-transparent bg-linear-to-tr rounded-full animate-pulse duration-300 transition-all"></div>
                                <div className="float-medium absolute bottom-1/6 right-2/3 w-60 h-60 from-cyan-600/5 via-slate-200/5 to-transparent bg-linear-to-tr rounded-full animate-pulse duration-300 transition-all"></div>

                                <FadeUp duration={0.8} delay={0.6}>
                                    <h2 className="text-3xl sm:text-4xl float-fast font-black text-center mb-8 sm:mb-12 bg-linear-to-r from-cyan-400 to-purple-400 text-transparent bg-clip-text">
                                        ⟨ AVAILABLE GAMES ⟩
                                    </h2>
                                </FadeUp>

                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">

                                    {AvailableGames.map((game) => (
                                        <FadeUp key={game.id} duration={0.8} delay={0.8 + game.delay}>
                                            <button
                                                onClick={() => !game.disabled && navigate(game.path)}
                                                disabled={game.disabled}
                                                className={`group relative h-full w-full rounded-xl border-2 transition-all duration-500 overflow-hidden ${game.disabled
                                                    ? "border-slate-600/50 bg-slate-900/20 opacity-60 cursor-not-allowed"
                                                    : `border-cyan-500/50 bg-slate-900/40 hover:bg-slate-900/60 hover:border-cyan-400 hover:shadow-lg ${game.shadowColor} transform hover:-translate-y-2 cursor-pointer`
                                                    }`}
                                            >
                                                {/* Image for Memory Match */}
                                                {game.image && (
                                                    <div className="relative h-40 overflow-hidden">
                                                        <img
                                                            src={game.image}
                                                            alt={game.title}
                                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80"
                                                        />
                                                        <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-slate-900/80"></div>
                                                    </div>
                                                )}

                                                <div className={`p-6 ${game.image ? '' : 'pt-8'}`}>
                                                    {!game.image && (
                                                        <div className={`text-5xl mb-4 text-center ${game.color} bg-linear-to-r text-transparent bg-clip-text`}>
                                                            {game.icon}
                                                        </div>
                                                    )}

                                                    <h3 className="text-xl sm:text-2xl font-black mb-2 text-white text-center">
                                                        {game.title}
                                                    </h3>

                                                    <p className="text-slate-300 text-xs sm:text-sm mb-6 text-center">
                                                        {game.description}
                                                    </p>

                                                    {!game.disabled && (
                                                        <div className={`flex justify-center font-bold text-xs sm:text-sm transition-all ${game.color} text-transparent bg-clip-text`}>
                                                            <span className="flex items-center gap-2 group-hover:gap-3">
                                                                Play Now <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                                                            </span>
                                                        </div>
                                                    )}

                                                    {game.disabled && (
                                                        <p className="text-cyan-400 font-semibold text-xs sm:text-sm text-center">Coming Soon...</p>
                                                    )}
                                                </div>
                                            </button>
                                        </FadeUp>
                                    ))}
                                </div>
                                <div className="mt-8 sm:mt-12 text-center py-6 sm:py-8">
                                    <FadeUp duration={0.8} delay={1.6}>
                                        <p className="text-sm sm:text-base text-slate-400 mb-4 sm:mb-6">
                                            Ready to explore the cosmos of gaming?
                                        </p>
                                        <button
                                            onClick={() => navigate("/games")}
                                            className="float-medium inline-flex cursor-pointer items-center gap-2 sm:gap-3 bg-linear-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-black text-xs sm:text-base text-white shadow-lg shadow-cyan-500/50 hover:shadow-cyan-400/70 transition-all duration-300 transform hover:scale-105"
                                        >
                                            <span className="text-2xl">
                                                <GiGamepad />
                                            </span>
                                            Start Gaming
                                        </button>
                                    </FadeUp>
                                </div>
                                {/* About Project Section */}
                                <div className="mt-12 sm:mt-16 pt-8 sm:pt-12 border-t border-purple-500/30">
                                    <FadeUp duration={0.8} delay={1.8}>
                                        <div className="text-center mb-8">
                                            <h3 className="text-2xl sm:text-3xl font-black mb-2 bg-linear-to-r from-cyan-400 via-purple-400 to-pink-400 text-transparent bg-clip-text flex items-center justify-center gap-2">
                                                <FaBook className="text-cyan-400" /> ⟨ ABOUT THIS PROJECT ⟩
                                            </h3>
                                            <p className="text-slate-400 text-sm sm:text-base ">Educational gaming platform built for school</p>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                            <div className="float-medium p-6 rounded-lg bg-linear-to-br from-cyan-900/20 to-slate-900/20 border border-cyan-500/40 shadow-lg shadow-cyan-500/20 hover:border-cyan-400 transition-all group">
                                                <div className="text-3xl text-cyan-400 mb-3 transform group-hover:scale-105 transition-transform">
                                                    <GiLightBulb />
                                                </div>
                                                <h4 className="font-bold text-cyan-300 mb-2">Educational</h4>
                                                <p className="text-slate-400 text-sm">A final HCI project showcasing user interaction and visual feedback through an interactive website.</p>
                                            </div>

                                            <div className="float-medium p-6 rounded-lg bg-linear-to-br from-purple-900/20 to-slate-900/20 border border-purple-500/40 shadow-lg shadow-purple-500/20 hover:border-purple-400 transition-all group">
                                                <div className="text-3xl text-purple-400 mb-3 transform group-hover:scale-105 transition-transform">
                                                    <BiCodeBlock />
                                                </div>
                                                <h4 className="font-bold text-purple-300 mb-2">Clean Code</h4>
                                                <p className="text-slate-400 text-sm">
                                                    Designed by a 2nd‑year college student, applying best practices with TypeScript and modular components.
                                                </p>

                                            </div>

                                            <div className="float-medium p-6 rounded-lg bg-linear-to-br from-pink-900/20 to-slate-900/20 border border-pink-500/40 shadow-lg shadow-pink-500/20 hover:border-pink-400 transition-all group">
                                                <div className="text-3xl text-pink-400 mb-3 transform group-hover:scale-105 transition-transform">
                                                    <SiCreatereactapp />
                                                </div>
                                                <h4 className="font-bold text-pink-300 mb-2">Innovation</h4>
                                                <p className="text-slate-400 text-sm">Delivering creative game design enhanced by smooth animations and an intuitive, user‑focused experience.</p>
                                            </div>

                                            <div className="float-medium p-6 rounded-lg bg-linear-to-br from-red-900/20 to-slate-900/20 border border-red-500/40 shadow-lg shadow-red-500/20 hover:border-red-400 transition-all group">
                                                <div className="text-3xl text-red-400 mb-3 transform group-hover:scale-105 transition-transform">
                                                    <FaRocket />
                                                </div>
                                                <h4 className="font-bold text-red-300 mb-2">Future Goals</h4>
                                                <p className="text-slate-400 text-sm">Continuous updates with new games and features coming soon</p>
                                            </div>
                                        </div>
                                    </FadeUp>
                                </div>
                                {/* Features Section */}
                                <div className="mt-12 sm:mt-16 pt-8 sm:pt-12 border-t border-purple-500/30">
                                    <FadeUp duration={0.8} delay={1.4}>

                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                                            {features.map((feature, idx) => (
                                                <div key={idx} className="float-slow p-4 sm:p-6 rounded-lg bg-linear-to-br from-cyan-900/20 to-purple-900/20 border border-cyan-500/40 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all group hover:-translate-y-1">
                                                    <div className="mb-4 transform group-hover:scale-105 transition-transform">
                                                        {feature.icon}
                                                    </div>
                                                    <h4 className="text-lg sm:text-xl font-bold text-cyan-400 mb-2">{feature.title}</h4>
                                                    <p className="text-slate-300 text-xs sm:text-sm">
                                                        {feature.description}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    </FadeUp>
                                </div>





                            </div>
                        </div>
                    </div>
                </FadeUp>
            </section>
        </div>
    );
}
