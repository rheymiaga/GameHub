import './floatingAsteroid.css'
import { GiAsteroid } from "react-icons/gi";
import { useMemo } from "react";

export const FloatingAsteroids = ({ count = 23 }) => {
    const asteroids = useMemo(() => {
        const sizes = [1.5, 2, 2.5, 3];
        return Array.from({ length: count }, () => {
            const size = sizes[Math.floor(Math.random() * sizes.length)];
            return {
                top: Math.random() * 100,
                left: Math.random() * 100,
                duration: Math.random() * 6 + 4,
                delay: Math.random() * 5,
                size,
            };
        });
    }, [count]); // only regenerates if `count` changes

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {asteroids.map((a, i) => (
                <GiAsteroid
                    key={i}
                    style={{
                        top: `${a.top}%`,
                        left: `${a.left}%`,
                        fontSize: `${a.size}rem`,
                        animation: `float ${a.duration}s ease-in-out ${a.delay}s infinite`,
                    }}
                    className="absolute text-gray-800 drop-shadow-[10px_2px_0_#FFFFCC]"
                />
            ))}
        </div>
    );
};
