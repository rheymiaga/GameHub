import React from "react";
import type { Card as CardType } from "../MemoryGameUtils/MemoryTypes";



type Props = {
    card: CardType;
    flipped: boolean;
    disabled: boolean;
    onClick: () => void;
};

const Card: React.FC<Props> = ({ card, flipped, disabled, onClick }) => {
    return (
        <button
            className={`relative aspect-square rounded-lg transition-all focus:outline-none
        ${disabled ? "cursor-not-allowed" : "hover:scale-110 cursor-pointer"}
        group
      `}
            onClick={onClick}
            disabled={disabled}
            aria-label={flipped ? `face-up ${card.value}` : "face-down card"}
        >
            <div className="w-full h-full perspective-[900px]">
                <div
                    className={`relative w-full h-full transform-3d transition-transform duration-500
            ${flipped ? "transform-[rotateY(180deg)]" : ""}
          `}
                >
                    {/* Front (face-down) */}
                    <div
                        className="absolute inset-0 backface-hidden rounded-lg bg-linear-to-br from-slate-800 via-purple-900 to-slate-900
                       flex items-center justify-center font-semibold shadow-xl border-2 border-cyan-500/50 group-hover:border-cyan-400 group-hover:shadow-cyan-500/50 transition-all duration-300"
                    >
                        <span className="absolute font-black text-5xl bg-linear-to-r from-cyan-400 via-purple-400 to-pink-400 text-transparent bg-clip-text drop-shadow-lg">
                            ⧗
                        </span>
                    </div>

                    {/* Back (face-up) */}
                    <div
                        className="absolute inset-0 transform-[rotateY(180deg)] backface-hidden rounded-lg
                       bg-linear-to-br from-purple-800 via-slate-800 to-cyan-900 flex items-center justify-center shadow-xl border-2 border-purple-500/50 group-hover:border-purple-400 group-hover:shadow-purple-500/50 transition-all duration-300"
                    >
                        <span className="text-6xl md:text-7xl filter drop-shadow-lg" role="img" aria-hidden="true">{card.value}</span>
                    </div>
                </div>
            </div>
        </button>
    );
};

export default Card;
