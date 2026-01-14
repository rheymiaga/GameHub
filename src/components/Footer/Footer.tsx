import { NavLink } from "react-router-dom";
import { NavbarLinks } from "../Navbar/NavbarLinks";
import { FaMoon } from "react-icons/fa6";
import { SiSpaceship } from "react-icons/si";
import { GiAlienEgg, GiAlienFire, GiAlienStare, GiGamepadCross } from "react-icons/gi";
import '../../utils/FloatAnim.css'
import { socialLinks } from "./Socials/SocialLinks";

export const Footer = () => {
    const currentYear = new Date().getFullYear();



    return (
        <footer className="relative ">

            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-0 right-10 w-64 h-64 rounded-full bg-linear-to-br from-slate-200/10 to-cyan-300/5 blur-3xl"></div>
            </div>

            <div className="  relative bg-linear-to-b from-amber-600/50 via-purple-950/80 to-slate-950 border-t-4 border-cyan-500/50">

                <div className="flex justify-center py-8">

                    
                    <div className="flex items-center gap-4">
                        <FaMoon className="text-4xl text-cyan-400 animate-pulse" />
                        <h3 className="text-2xl font-black bg-linear-to-r from-cyan-400 to-purple-400 text-transparent bg-clip-text">
                            Game Hub
                        </h3>
                        <GiGamepadCross className="text-3xl text-purple-400 animate-bounce" />
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {/* About Section */}
                        <div className="md:col-span-1">
                            <h4 className="text-xl font-bold text-cyan-400 mb-4 flex items-center gap-2">
                                <FaMoon className="text-lg" /> About
                            </h4>
                            <p className="text-slate-300 text-sm leading-relaxed">
                                An immersive sci-fi gaming platform built as an educational school project with modern web technologies.
                            </p>
                        </div>

                        {/* Quick Links */}
                        <div className="md:col-span-1">
                            <h4 className="text-xl font-bold text-purple-400 mb-4">Quick Links</h4>
                            <ul className="space-y-2">
                                {NavbarLinks.map((link) => (
                                    <li key={link.label}>
                                        <NavLink
                                            to={link.to}
                                            className={({ isActive }) =>
                                                `flex items-center gap-2 text-sm transition-all duration-300 ${isActive
                                                    ? "text-cyan-400 font-semibold"
                                                    : "text-slate-400 hover:text-cyan-300"
                                                }`
                                            }
                                        >
                                            <span className="text-cyan-400">{link.icon}</span>
                                            {link.label}
                                        </NavLink>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Technology Stack */}
                        <div className="md:col-span-1">
                            <h4 className="text-xl font-bold text-pink-400 mb-4">Built With</h4>
                            <ul className="space-y-2 text-sm text-slate-400">
                                <li className="flex items-center gap-2 hover:text-pink-300 transition-colors">
                                    <span className="text-pink-400">⟩</span> React & TypeScript
                                </li>
                                <li className="flex items-center gap-2 hover:text-pink-300 transition-colors">
                                    <span className="text-pink-400">⟩</span> Tailwind CSS
                                </li>
                                <li className="flex items-center gap-2 hover:text-pink-300 transition-colors">
                                    <span className="text-pink-400">⟩</span> Framer Motion
                                </li>
                                <li className="flex items-center gap-2 hover:text-pink-300 transition-colors">
                                    <span className="text-pink-400">⟩</span> React Router
                                </li>
                            </ul>
                        </div>

                        {/* Social Links */}
                        <div className="md:col-span-1">
                            <h4 className="text-xl font-bold text-cyan-400 mb-4">Connect</h4>
                            <div className="flex gap-4">
                                {socialLinks.map((social) => (
                                    <a
                                        key={social.label}
                                        href={social.url}
                                        aria-label={social.label}
                                        className={`p-3 rounded-lg bg-slate-900/50 border border-cyan-500/30 text-cyan-400 transition-all duration-300 hover:border-cyan-400 hover:shadow-lg ${social.color}`}
                                    >
                                        {social.icon}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>


                    {/* Bottom Section */}
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs sm:text-sm text-slate-500 border-t border-slate-700 pt-4 mt-8">
                        <div className="flex flex-col sm:flex-row items-center gap-2 w-full sm:justify-between">
                            <p>© {currentYear} Game Hub</p>
                            <p className="font-medium text-slate-400">Designed & Built by Rhey Louie Miaga</p>
                        </div>
                    </div>

                </div>

                {/* Decorative stars with floating animation */}

                <div className="absolute bottom-0 left-0 text-purple-500/20 text-4xl float-slow">
                    <SiSpaceship />
                </div>
                <div className="absolute top-1/2 right-0 text-cyan-500/20 text-3xl float-medium">
                    <GiAlienStare />
                </div>
                <div className="absolute top-1/2 left-20 text-cyan-500/20 text-3xl float-fast">
                    <GiAlienFire />
                </div>
                <div className="absolute bottom-1/9 left-1/3 md:bottom-1/4 md:left-1/3 text-cyan-500/20 text-3xl float-slow">
                    <GiAlienEgg />
                </div>
                <div className="absolute bottom-1/9 right-1/3 md:bottom-1/4 md:right-1/3 text-cyan-500/20 text-3xl float-medium">
                    <GiAlienEgg />
                </div>
            </div>
        </footer>
    );
}