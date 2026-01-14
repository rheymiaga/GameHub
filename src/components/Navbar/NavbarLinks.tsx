
import { FaGamepad, FaHome } from "react-icons/fa";
import { GiAstronautHelmet } from "react-icons/gi";



export const NavbarLinks = [
    {
        label: 'Home',
        icon: <FaHome />,
        to: '/'
    },
    {
        label: 'Games',
        icon: <FaGamepad />,
        to: '/games'
    },
    {
        label: 'About',
        icon: <GiAstronautHelmet />,
        to: '/about'
    },

]