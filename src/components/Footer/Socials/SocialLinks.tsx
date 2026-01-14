import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa6";


export const socialLinks = [
    {
        icon: <FaGithub className="text-xl" />,
        label: "GitHub",
        url: "https://github.com/rheymiaga",
        color: "hover:text-white hover:shadow-white/50",
    },
    {
        icon: <FaLinkedin className="text-xl" />,
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/miaga-rhey-louie-b-6a1489397/",
        color: "hover:text-blue-400 hover:shadow-blue-400/50",
    },
    {
        icon: <FaEnvelope className="text-xl" />,
        label: "Email",
        url: "mailto:mrheylouie@gmail.com",
        color: "hover:text-pink-400 hover:shadow-pink-400/50",
    },
];