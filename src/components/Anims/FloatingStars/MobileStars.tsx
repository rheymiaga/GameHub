import "./floatingStars.css";

export const MobileStars = ({ count = 10 }) => {
    const stars = Array.from({ length: count }, () => {

        const sizes = [0.1, 0.2, 0.3];
        const size = sizes[Math.floor(Math.random() * sizes.length)];

        return {
            top: Math.random() * 100,
            left: Math.random() * 100,
            duration: Math.random() * 4 + 3,
            delay: Math.random() * 5,
            size,
        };
    });

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-lg">
            {stars.map((s, i) => (
                <div
                    key={i}
                    style={{
                        top: `${s.top}%`,
                        left: `${s.left}%`,
                        width: `${s.size}rem`,
                        height: `${s.size}rem`,
                        animation: `float ${s.duration}s ease-in-out ${s.delay}s infinite`,
                    }}
                    className="absolute rounded-full bg-amber-100/80 shadow-lg shadow-amber-50 brightness-125"
                />
            ))}
        </div>
    );
};
