import { RiReactjsFill, RiTailwindCssFill } from "react-icons/ri"
import { SiTypescript, SiVite } from "react-icons/si"


export const AboutData = [
    {
        id: 1,
        title: "Challenges",
        description: "Challenge your mind with a variety of fun and brain‑boosting games. Test your focus, memory, and strategy across different levels!",
        icon: "🧠",
        stats: "Mind Games",
        color: "from-cyan-500 to-blue-500"
    },
    {
        id: 2,
        title: "Strategic Gameplay",
        description: "Every game is designed with strategy in mind. Develop tactics and improve your gaming abilities with each play.",
        icon: "⚔️",
        stats: "Multiple Modes",
        color: "from-purple-500 to-pink-500"
    },
    {
        id: 3,
        title: "Immersive Experience",
        description: "Built with cutting-edge React and TypeScript. Experience smooth animations, responsive design, and stunning visuals.",
        icon: "🎮",
        stats: "Responsive",
        color: "from-green-500 to-cyan-500"
    },
    {
        id: 4,
        title: "Track Your Progress",
        description: "Monitor your performance with detailed statistics. See your improvement over time with comprehensive game metrics.",
        icon: "📊",
        stats: "Live Stats",
        color: "from-yellow-500 to-orange-500"
    }
];

export const techStack = [
    { name: "React", emoji: <RiReactjsFill /> },
    { name: "TypeScript", emoji: <SiTypescript /> },
    { name: "Tailwind CSS", emoji: <RiTailwindCssFill /> },
    { name: "Vite", emoji: <SiVite /> },
];