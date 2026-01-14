import { FaGamepad } from "react-icons/fa"
import { FloatingStars } from "../../../Anims/FloatingStars/FloatingStars"
import { gameData } from "../../../../assets/dummyData/dummyData"
import { NavLink } from "react-router-dom"
import { GiGamepadCross } from "react-icons/gi"
import { FadeUp } from "../../../../utils/FadeUp"
import { ShootingStars } from "../../../Anims/ShootingStars/ShootingStars"

export const GamePage = () => {


    return (
        <div className="flex-5">

            <section className="min-h-screen bg-gray-950 w-full p-4 overflow-hidden relative">
                <ShootingStars />
                <FloatingStars />

                <FadeUp>
                    <div className=" w-full h-full rounded-2xl backdrop-blur-xs border-2 border-gray-500/40 bg-linear-to-tr from-gray-600/20 via-slate-400/10 to-purple-900/15 brightness-150 overflow-hidden">
                        <div className=" w-full flex mx-4 py-4 md:py-8 md:mx-8">
                            <h2 className="font-bold flex items-center gap-2 text-4xl lg:text-5xl bg-linear-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent font-serif drop-shadow-[0_2px_2px] drop-shadow-black">
                                <FaGamepad className="text-amber-500" />  Games
                            </h2>
                        </div>

                        <div className="border-t-2 border-slate-300/20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 px-4 py-2 bg-slate-950/70">

                            {gameData.map((games) => (

                                <NavLink
                                    key={games.id}
                                    to={games.to}
                                    className="border relative group bg-slate-900/40 rounded-2xl"

                                >
                                    {({ isActive }) => (
                                        <>
                                            <span className="relative w-full flex items-center justify-center">
                                                <img src={games.img} alt={games.alt}
                                                    className="rounded-t-2xl border-2 bg-linear-to-r from-gray-500/80 via-amber-400/70
                                             to-purple-500/50 border-transparent bg-clip-border animate-pulse md:animate-none md:group-hover:animate-pulse transition duration-300 "

                                                />
                                                <span className={`hidden md:flex items-center gap-1 absolute font-bold ${games.color} text-transparent bg-clip-text text-xl md:text-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}>
                                                    <GiGamepadCross className={`${games.iconColor} group-hover:animate-bounce duration-500 transition-all`} /> {games.status}
                                                </span>
                                                <span className={`flex items-center md:hidden gap-1 absolute font-bold ${games.color} animate-pulse text-transparent bg-clip-text text-xl transition-all duration-500`}>
                                                    <GiGamepadCross className={`${games.iconColor} animate-bounce duration-500 transition-all`} /> {games.status}
                                                </span>
                                            </span>


                                            <span className="absolute w-full h-full top-0 bg-linear-to-t rounded-2xl from-gray-800/20 via-gray-700/40 to-transparent">
                                            </span>
                                            <div className=" flex flex-col justify-between px-3 md:px-5 py-2 md:py-4">
                                                <h1 className="font-bold text-xl sm:text-2xl font-serif text-amber-200 relative">{games.name}
                                                    <span
                                                        className={`absolute bottom-0.5 left-0 h-0.5 bg-linear-to-r from-cyan-400 via-purple-400 to-amber-400 transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"
                                                            }`}
                                                    />

                                                </h1>

                                                <p className=" text-slate-100/80">
                                                    {games.desc}
                                                </p>

                                            </div>
                                        </>
                                    )}

                                </NavLink>

                            ))}

                        </div>

                    </div>
                </FadeUp>
            </section >


        </div >
    )
}