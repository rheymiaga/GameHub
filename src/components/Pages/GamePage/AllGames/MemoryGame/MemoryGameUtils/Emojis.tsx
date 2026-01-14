
import { FaSpaceShuttle, FaUserAstronaut } from "react-icons/fa";
import { FaSpaceAwesome, FaRocket, FaMoon, FaStar, FaAtom, FaRobot } from "react-icons/fa6";
import { GiAlienEgg, GiAlienFire, GiAlienSkull, GiAlienStare, GiAstronautHelmet, GiSpaceship, GiSpaceSuit, GiUfo } from "react-icons/gi";

export const EMOJIS = [
    <FaSpaceAwesome />, <FaRocket />, < GiUfo />, <FaUserAstronaut />, <FaMoon />, <FaStar />, <FaAtom />, <FaRobot />,
    <GiSpaceship />, <GiSpaceSuit />, <FaSpaceShuttle />, < GiAstronautHelmet />, <GiAlienSkull />, <GiAlienFire />, <GiAlienStare />, <GiAlienEgg />
];

export function createDeck(size = 16) {
    const pairs = size / 2;
    const base = EMOJIS.slice(0, pairs);
    const deck = [...base, ...base]
        .map((value, i) => ({ id: i + 1, value, matched: false }))
        .sort(() => Math.random() - 0.5);
    return deck;
}
