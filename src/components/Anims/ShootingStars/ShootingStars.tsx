import './shootingStars.css'

export const ShootingStars = () => {

    return (
        <div className="absolute inset-2  -left-5 pointer-events-none">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
                <div
                    key={i}
                    className="absolute z-10 w-1 h-1 bg-white rounded-full"
                    style={{
                        top: `${(i / 11) * 100}%`,
                        left: '-12px',
                        animation: `shootingStar ${3 + i * 0.5}s ease-in-out infinite`,
                        animationDelay: `${i * 3}s`,
                        boxShadow: '0 0 20px 8px rgba(168, 85, 247, 0.8), 0 0 40px 12px rgba(168, 85, 247, 0.4)'
                    }}
                ></div>
            ))}
        </div>
    )
}