import { NavLink } from "react-router-dom";
import { NavbarLinks } from "./NavbarLinks";
import { FloatingStars } from "../Anims/FloatingStars/FloatingStars";
import { useState } from "react";
import { MobileStars } from "../Anims/FloatingStars/MobileStars";
import { GiAlienBug } from "react-icons/gi";



export function Navbar() {

    const [isOpen, setIsOpen] = useState(false)

    return (
        <>
            {/*Desktop Navbar*/}
            <div className="flex-0 hover:flex-1 border-x-8 from-gray-900/90 bg-linear-to-t via-purple-950/95 to-gray-950/80  border-gray-600/40 hidden md:inline relative transition-all ease-in-out duration-500 " >
                <span className="w-full flex items-center justify-center">
                    <span className="text-amber-100  mt-4 flex items-center gap-2 text-2xl transition-transform duration-500 ease-in font-bold font-serif"><GiAlienBug /> Sci-fi</span>
                </span>
                <FloatingStars />
                <nav className=" w-full h-max text-white p-4">
                    <ul className="flex flex-col space-y-2 sticky top-1/12">
                        {NavbarLinks.map((link) => (
                            <NavLink
                                key={link.label}
                                to={link.to}
                                className={({ isActive }) => `group px-3 -rotate-6 lg:px-4 py-2 lg:py-3 text-sm md:text-lg lg:text-base relative transition-all duration-300 flex items-center 
                        hover:bg-gray-900/20 rounded-xl font-serif border-2 backdrop-blur-sm bg-slate-500/20
                         ${isActive ? "border-gray-600/50 bg-gray-900/20 inset-shadow-sm shadow-gray-500/20"
                                        : "border-gray-900/30 hover:border-gray-600/50 shadow-md shadow-gray-900/20"
                                    }`}
                            >
                                {({ isActive }) => (
                                    <>
                                        <span className="mr-2 text-sm md:text-[15px] lg:text-base text-amber-500 group-hover:text-amber-300 transition-all">
                                            {link.icon}
                                        </span>
                                        <span className="text-amber-100 group-hover:text-amber-300 relative">
                                            {link.label}
                                            <span
                                                className={`absolute -bottom-1 left-0 h-0.5 bg-amber-400 transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"
                                                    }`}
                                            />
                                        </span>
                                    </>
                                )}

                            </NavLink>
                        ))}
                    </ul>
                </nav>
            </div>


            {/*Mobile Navbar*/}
            <nav className="md:hidden bg-linear-to-br from-gray-950/90 via-purple-950/90 border-b-4 border-purple-900 to-gray-900/90 items-center relative">
                <FloatingStars />
                <span className="absolute right-1/12 top-4 text-shadow-xl text-amber-100 text-2xl shadow-cyan-400 font-bold font-serif flex items-center gap-2">
                    <GiAlienBug /> Sci-fi </span>
                <div className="items-center py-3 mx-4 space-y-2">

                    <button className="text-amber-500 hover:text-amber-300 focus:outline-none transition-all p-2 rounded-xl
                     border-2 border-slate-900/30 hover:border-slate-600/50 relative backdrop-blur-xl shadow-md shadow-purple-900/20 hover:shadow-lg hover:shadow-amber-500/30
                     " onClick={() => setIsOpen(!isOpen)}>
                        <div className="space-y-2 relative">
                            <span className={`block w-6 h-0.5 bg-current transition-all
                                ${isOpen ? "rotate-45 translate-y-2.5" : ""}`} />
                            <span className={`block w-6 h-0.5 bg-current transition-all ${isOpen ? "opacity-0" : ""}`} />
                            <span className={`block w-6 h-0.5 bg-current transition-all
                                ${isOpen ? "-rotate-45 -translate-y-1.75" : ""}`} />
                        </div>
                    </button>
                    {isOpen && (
                        <div className=" md:hidden bg-slate-900 rounded-2xl
                border-t-4 border-purple-900/40 relative shadow-lg shadow-purple-900/30 w-full">
                            <div className=" px-4 py-4 space-y-2 relative">
                                {NavbarLinks.map((link) => (
                                    <NavLink
                                        key={link.label} to={link.to}
                                        onClick={() => setIsOpen(false)} className={({ isActive }) => `block px-4 py-3 text-sm rounded-xl transition-all items-center ${isActive ? 'bg-slate-600/30 text-amber-400' : 'text-amber-100 hover:bg-slate-600/20 hover:shadow-md hover:shadow-slate-500/30'
                                            } border-2 ${isActive ? 'border-slate-600/50' : 'border-slate-500/30'}`}

                                    >
                                        <span className="absolute right-1/8 rounded-lg border-slate-600/40 border-2 max-w-45 h-9 w-full bg-linear-to-br from-gray-950/90 via-purple-950/90 to-gray-900/90">
                                            <MobileStars />
                                        </span>
                                        <span className="mr-3 text-amber-500">
                                            {link.icon}
                                        </span>
                                        {link.label}

                                    </NavLink>

                                ))}



                            </div>
                        </div>
                    )}
                </div>
            </nav>

        </>
    );
}
