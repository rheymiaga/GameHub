import { FaGamepad, FaRocket, FaStar } from "react-icons/fa6";
import game1 from '../../../../../assets/thumbnails/game1.png';
import game2 from '../../../../../assets/thumbnails/game2.png';
import game3 from '../../../../../assets/thumbnails/game3.png';

export const AvailableGames = [
    {
        id: 1,
        title: "Memory Match",
        description: "Match space cards and test your memory. 3 difficulty levels await.",
        icon: <FaStar className="text-4xl" />,
        color: "from-cyan-600 to-purple-600",
        shadowColor: "shadow-cyan-500/50",
        path: "/MemoryGame",
        delay: 0,
        image: game1,

    },
    {
        id: 2,
        title: "Guess The Spy",
        description: "Step into the shadows of Yoru, where mystery and danger lurk at every turn.",
        icon: <FaRocket className="text-4xl" />,
        color: "from-purple-600 to-pink-600",
        shadowColor: "shadow-purple-500/50",
        path: "/GuessTheSpy",
        delay: 0.2,
        image: game2,
    },
    {
        id: 3,
        title: "Chamber",
        description: "Escape the haunted chamber filled with puzzles, traps, and secrets waiting to be uncovered.",
        icon: <FaGamepad className="text-4xl" />,
        color: "from-pink-600 to-red-600",
        shadowColor: "shadow-pink-500/50",
        path: "/games",
        delay: 0.4,
        image: game3,
        disabled: true,
    },

];
