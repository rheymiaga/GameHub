import { useState } from "react";
import './guessTheSpy.css'
import '../../../../../index.css'
import { useNavigate } from "react-router-dom";
import { CATEGORIES } from "./Categories";
import { FloatingAsteroids } from "../../../../Anims/FloatingAsteroid/FloatingAsteroid";
import { ShootingStars } from "../../../../Anims/ShootingStars/ShootingStars";
import { FloatingStars } from "../../../../Anims/FloatingStars/FloatingStars";
import { FaArrowLeft } from "react-icons/fa";
import { GiAlienBug, GiAstronautHelmet } from "react-icons/gi";

interface GameCategory {
    category: string;
    words: string[];
}


interface PlayerRole {
    name: string;
    role: "civilian" | "spy";
    word?: string;
    revealed?: boolean;
}



export const GuessTheSpy = () => {
    const navigate = useNavigate();
    const [gamePhase, setGamePhase] = useState<"input" | "reveal" | "discussion" | "voting" | "voteResult" | "result">("input");
    const [playerNames, setPlayerNames] = useState<string[]>(["", "", ""]);
    const [players, setPlayers] = useState<PlayerRole[]>([]);
    const [allPlayers, setAllPlayers] = useState<PlayerRole[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<GameCategory | null>(null);
    const [currentRevealIdx, setCurrentRevealIdx] = useState(0);
    const [flipped, setFlipped] = useState(false);
    const [showContent, setShowContent] = useState(false);
    const [hints, setHints] = useState<{ [key: number]: string }>({});
    const [usedHints, setUsedHints] = useState<number[]>([]);
    const [votedOut, setVotedOut] = useState<number | null>(null);
    const [gameResult, setGameResult] = useState<string>("");
    const [voteConfirm, setVoteConfirm] = useState<number | null>(null);

    const handlePlayerNameChange = (index: number, name: string) => {
        const newNames = [...playerNames];
        newNames[index] = name;
        setPlayerNames(newNames);
    };

    const addPlayer = () => {
        setPlayerNames([...playerNames, ""]);
    };

    const removePlayer = (index: number) => {
        if (playerNames.length > 2) {
            const newNames = playerNames.filter((_, i) => i !== index);
            setPlayerNames(newNames);
        }
    };

    const startGame = () => {
        const validNames = playerNames.filter(name => name.trim() !== "");
        if (validNames.length < 2) {
            alert("Please enter at least 2 players!");
            return;
        }

        const category = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
        setSelectedCategory(category);

        const spyIndex = Math.floor(Math.random() * validNames.length);
        const word = category.words[Math.floor(Math.random() * category.words.length)];

        const newPlayers: PlayerRole[] = validNames.map((name, i) => ({
            name,
            role: i === spyIndex ? "spy" : "civilian",
            word: i === spyIndex ? undefined : word,
            revealed: false,
        }));

        setAllPlayers(newPlayers);
        setPlayers(newPlayers);
        setGamePhase("reveal");
        setCurrentRevealIdx(0);
        setFlipped(false);
    };

    const flipCard = () => {
        setFlipped(true);
        setTimeout(() => {
            setShowContent(true);
        }, 300);
    };

    const nextReveal = () => {
        if (currentRevealIdx < players.length - 1) {
            setCurrentRevealIdx(currentRevealIdx + 1);
            setFlipped(false);
            setShowContent(false);
        } else {
            setGamePhase("discussion");
        }
    };

    const giveHint = (playerIndex: number) => {
        if (usedHints.includes(playerIndex)) return;

        const player = players[playerIndex];
        if (player.role === "civilian" && player.word) {
            const hint = `${player.word.toLowerCase()}`;
            setHints({ ...hints, [playerIndex]: hint });
            setUsedHints([...usedHints, playerIndex]);
        } else if (player.role === "spy") {
            setHints({ ...hints, [playerIndex]: "Spy" });
            setUsedHints([...usedHints, playerIndex]);
        }
    };

    const confirmVote = (playerIndex: number) => {
        const votedPlayer = players[playerIndex];

        if (votedPlayer.role === "spy") {
            // Spy voted out - civilians win
            setGameResult("🎉 Civilians WIN! The spy has been eliminated!");
            setVotedOut(playerIndex);
            setGamePhase("result");
            setVoteConfirm(null);
        } else {
            // Civilian voted out - check if game should continue
            const remainingPlayers = players.filter((_, i) => i !== playerIndex);
            const remainingSpies = remainingPlayers.filter(p => p.role === "spy");
            const remainingCivilians = remainingPlayers.filter(p => p.role === "civilian");

            // Check win conditions
            if (remainingSpies.length === 0) {
                // All spies eliminated - civilians win (shouldn't happen in this game type)
                setGameResult("🎉 Civilians WIN!");
                setVotedOut(playerIndex);
                setGamePhase("result");
                setVoteConfirm(null);
            } else if (remainingCivilians.length === 0 || remainingPlayers.length === 2) {
                // No civilians left or only 2 players left (spy + 1) - spy wins
                setGameResult("🕵️ Spy WINS! Spy is among the last standing!");
                setVotedOut(playerIndex);
                setGamePhase("result");
                setVoteConfirm(null);
            } else {
                // Game continues - show vote result card before going to discussion
                setVotedOut(playerIndex);
                setGamePhase("voteResult");
                setVoteConfirm(null);
            }
        }
    };

    const resetGame = () => {
        setGamePhase("input");
        setPlayerNames(["", "", ""]);
        setPlayers([]);
        setAllPlayers([]);
        setSelectedCategory(null);
        setCurrentRevealIdx(0);
        setFlipped(false);
        setShowContent(false);
        setHints({});
        setUsedHints([]);
        setVotedOut(null);
        setGameResult("");
        setVoteConfirm(null);
    };

    return (
        <div className="w-full min-h-screen bg-linear-to-right from-purple-950 via-black/90 to bg-gray-950">

            <div className="w-full min-h-screen px-6 py-4 sm:px-10 sm:py-6 md:px-14 md:py-8 
    bg-linear-to-right from-gray-900 via-slate-800 to-black 
     shadow-[inset_0_0_40px_rgba(0,200,255,0.3)]
    border border-slate-600/70 backdrop-blur-md relative overflow-hidden">
                <FloatingAsteroids />
                <ShootingStars />
                <FloatingStars />
                {/* Metallic panel seams */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px)] 
        bg-size-[40px_100%] opacity-20"></div>
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] 
        bg-size-[100%_40px] opacity-20"></div>

                {/* Cockpit glow */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,255,0.15)_0%,transparent_70%)]"></div>

                <div className=" w-full rounded-2xl border-cyan-400/40 border-[6px]
        flex py-8 items-center justify-center shadow-inner relative">

                    <div className="text-center z-10">
                        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold 
                text-cyan-200 tracking-widest 
                drop-shadow-[0_0_25px_rgba(0,255,255,0.9)] glow-text">
                            🔍 Guess The Spy
                        </h1>
                        <p className="text-sm sm:text-base md:text-lg text-slate-200 mt-3 
                font-light italic drop-shadow-[0_0_12px_rgba(0,255,255,0.6)]">
                            In a world of secrets, only the sharpest survive.
                        </p>
                    </div>

                </div>
                <button
                    onClick={() => navigate("/games ")}
                    className="rounded-md bg-linear-to-r w-max from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 px-4 py-2 
                        cursor-pointer my-2 ml-4 font-bold absolute flex items-center gap-2 group shadow-lg shadow-cyan-500/50 hover:shadow-cyan-400/70 transition-all duration-300"
                >
                    <span className="group-hover:animate-slide-left text-lg">
                        <FaArrowLeft />
                    </span>
                    <span className="text-white">Back to Game Page</span>
                </button>
                {/* Game Content */}
                <div className=" relative scale-z-75 w-full bg-linear-to-r from-transparent via-purple-600/10 to-transparent sm:p-8 md:px-12 md:py-10">


                    <div className="group hidden xl:inline ">
                        <div className="bg-linear-to-r from-transparent via-cyan-500/15 group-hover:via-green-500/15 to-transparent 
      lg:flex 2xl:flex-col items-center text-4xl lg:text-5xl glow-card text-cyan-500/60 group-hover:text-green-500/60 font-serif 
      justify-center overflow-hidden backdrop-blur-2xl absolute xl:w-56 xl:h-72 2xl:w-64 2xl:h-80 top-1/4 lg:-left-8 2xl:left-1/11
      transition-all duration-700 rounded-2xl border-2 border-dashed border-slate-200/40">
                            <div className="w-full absolute h-90 group-hover:opacity-100 transition-all duration-700 opacity-0 justify-center mx-auto border items-center flex border-cyan-500/50 rounded-lg
                             overflow-hidden bg-gray-900/50 backdrop-blur-sm mb-8 cursor-pointer group">
                                <div className="absolute inset-2 bg-linear-to-r from-transparent via-cyan-400/40 to-transparent animate-pulse" style={{ animation: 'scan 2s ease-in-out infinite' }}></div>
                                <div className="absolute top-1/4 left-0 right-0 h-px bg-linear-to-r from-transparent via-cyan-500 to-transparent"></div>
                                <div className="absolute top-1/2 left-0 right-0 h-px bg-linear-to-r from-transparent via-cyan-400 to-transparent opacity-60"></div>
                                <div className="absolute bottom-1/4 left-0 right-0 h-px bg-linear-to-r from-transparent via-cyan-500/50 to-transparent"></div>
                                <div className="absolute inset-0 group-hover:bg-cyan-500/10 transition-all duration-300"></div>

                            </div>
                            <span className="flex absolute flex-col transition-all duration-300">
                                <GiAstronautHelmet /> Civilian
                            </span>
                            <div className="absolute inset-1 bg-[linear-gradient(to_right,rgba(255,255,255,1)_1px,transparent_1px)] 
        bg-size-[40px_100%] opacity-20"></div>
                            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,1)_1px,transparent_1px)] 
        bg-size-[100%_40px] opacity-20"></div>
                        </div>
                    </div>

                    <div className="group hidden xl:inline ">
                        <div className="bg-linear-to-r from-transparent via-cyan-500/15 group-hover:via-red-500/15 to-transparent 
      lg:flex flex-col items-center text-4xl lg:text-5xl glow-card text-cyan-500/60 group-hover:text-red-500/60 font-serif 
      justify-center overflow-hidden backdrop-blur-2xl absolute xl:w-56 xl:h-72 2xl:w-64 2xl:h-80 top-1/4 lg:-right-8 2xl:right-1/11
      transition-all duration-700 rounded-2xl border-2 border-dashed border-slate-200/40">
                            <div className="w-full h-90 absolute group-hover:opacity-100 transition-all duration-700 opacity-0 justify-center mx-auto border items-center flex border-cyan-500/50 rounded-lg overflow-hidden
                             bg-gray-900/50 backdrop-blur-sm mb-8 cursor-pointer group">
                                <div className="absolute inset-2 bg-linear-to-r from-transparent via-cyan-400/40 to-transparent animate-pulse" style={{ animation: 'scan 2s ease-in-out infinite' }}></div>
                                <div className="absolute top-1/4 left-0 right-0 h-px bg-linear-to-r from-transparent via-cyan-500 to-transparent"></div>
                                <div className="absolute top-1/2 left-0 right-0 h-px bg-linear-to-r from-transparent via-cyan-400 to-transparent opacity-60"></div>
                                <div className="absolute bottom-1/4 left-0 right-0 h-px bg-linear-to-r from-transparent via-cyan-500/50 to-transparent"></div>
                                <div className="absolute inset-0 group-hover:bg-cyan-500/10 transition-all duration-300"></div>

                            </div>
                            <span className="flex absolute flex-col transition-all duration-300">
                                <GiAlienBug /> Spy
                            </span>
                            <div className="absolute inset-1 bg-[linear-gradient(to_right,rgba(255,255,255,1)_1px,transparent_1px)] 
        bg-size-[40px_100%] opacity-20"></div>
                            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,1)_1px,transparent_1px)] 
        bg-size-[100%_40px] opacity-20"></div>
                        </div>
                    </div>

                    {gamePhase === "input" && (
                        <div className="space-y-6 max-w-3xl mx-auto">
                            <div className="bg-gray-800/50 border-2 border-slate-700/40 rounded-2xl p-6 sm:p-8
              shadow-lg shadow-gray-900/50">
                                <h2 className="text-2xl font-bold text-amber-100 mb-6">Enter Player Names</h2>

                                <div className="space-y-4">
                                    {playerNames.map((name, idx) => (
                                        <div key={idx} className="flex gap-3 items-center">
                                            <input
                                                type="text"
                                                value={name}
                                                onChange={(e) => handlePlayerNameChange(idx, e.target.value)}
                                                placeholder={`Player ${idx + 1}`}
                                                className="flex-1 px-4 py-2 bg-gray-700/40 border border-slate-600/40 
                        rounded-lg text-slate-200 placeholder-slate-400 focus:outline-none 
                        focus:border-amber-500/60"
                                            />
                                            {playerNames.length > 2 && (
                                                <button
                                                    onClick={() => removePlayer(idx)}
                                                    className="px-3 py-2 bg-red-600/30 text-red-300 rounded-lg 
                          hover:bg-red-600/50 transition-all"
                                                >
                                                    ✕
                                                </button>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                <button
                                    onClick={addPlayer}
                                    className="w-full mt-4 px-4 py-2 bg-slate-700/30 text-slate-300 
                  rounded-lg hover:bg-slate-600/40 transition-all font-semibold "
                                >
                                    + Add Player
                                </button>

                                <button
                                    onClick={startGame}
                                    className="w-full mt-6 bg-linear-to-r from-purple-500 to-cyan-600 text-gray-600 
                  font-bold py-3 rounded-lg hover:shadow-lg hover:shadow-purple-500/50 
                  transition-all duration-150 text-lg cursor-pointer"
                                >
                                    START GAME
                                </button>
                            </div>
                        </div>
                    )}

                    {gamePhase === "reveal" && selectedCategory && (
                        <div className="max-w-4xl mx-auto space-y-6">
                            <div className="bg-gray-800/50 border-2 border-slate-700/40 rounded-2xl p-6 sm:p-8
              shadow-lg shadow-gray-900/50">
                                <h2 className="text-2xl font-bold text-amber-100 mb-4">Roles</h2>

                                <div className="flex justify-center mb-8">
                                    <div
                                        className={`flip-card w-64 h-80 cursor-pointer ${flipped ? "flipped" : ""}`}
                                        onClick={flipCard}
                                    >
                                        <div className="flip-card-inner 0 ">
                                            <div className="flip-card-front relative bg-linear-to-br hover:shadow-purple-500/50 
                  transition-all duration-500 group-hover:scale-105 group-hover:rotate-x-85 from-purple-600 to-blue-600 border-4 border-amber-400 rounded-xl flex items-center justify-center">

                                                <div className="text-center group-hover:opacity-0 transition-opacity duration-300">
                                                    <p className="text-4xl mb-4">🎭</p>
                                                    <p className="text-2xl font-bold text-amber-100">{players[currentRevealIdx]?.name}</p>
                                                    <p className="text-sm text-amber-200 mt-4 animate-pulse">Click to Reveal</p>
                                                </div>

                                            </div>

                                            <span className="opacity-0 group-hover:opacity-100 absolute top-5 right-1/3  bg-linear-to-br from-transparent via-cyan-100/15 to-cyan-100/30 rounded-t-full  shadow-purple-300"></span>

                                            <div className="flip-card-back bg-linear-to-br from-amber-600 to-red-600 border-4 border-amber-400 rounded-xl flex items-center justify-center flex-col">
                                                <div className="text-center">
                                                    {showContent && (
                                                        <>
                                                            {players[currentRevealIdx]?.role === "spy" ? (
                                                                <>
                                                                    <p className="text-5xl mb-4">🕵️</p>
                                                                    <p className="text-3xl font-bold text-white">YOU'RE THE SPY</p>
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <p className="text-slate-300 mb-8 flex flex-col items-center justify-center">Category: <span className="text-amber-300 font-bold text-xl">{selectedCategory.category}</span></p>
                                                                    <p className="text-4xl mb-4">👤</p>
                                                                    <p className="text-2xl font-bold text-white mb-4">CIVILIAN</p>
                                                                    <p className="text-3xl font-bold text-yellow-200">{players[currentRevealIdx]?.word}</p>
                                                                </>
                                                            )}
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    onClick={nextReveal}
                                    className="w-full bg-linear-to-r from-transparent via-purple-500 text-gray-100 to-transparent 
                  font-bold py-3 rounded-lg hover:shadow-lg hover:shadow-purple-500/50 
                  transition-all duration-150"
                                >
                                    {currentRevealIdx === players.length - 1 ? "START GAME" : "NEXT PLAYER"}
                                </button>
                            </div>
                        </div>
                    )}

                    {gamePhase === "discussion" && selectedCategory && (
                        <div className="max-w-3xl mx-auto space-y-6">
                            <div className="bg-gray-800/50 border-2 border-slate-700/40 rounded-2xl p-6 sm:p-8
              shadow-lg shadow-gray-900/50">
                                <h2 className="text-2xl font-bold text-amber-100 mb-2">Discussion Time</h2>

                                <div className="space-y-3 mb-8 max-h-96 overflow-y-auto">
                                    {players.map((player, idx) => (
                                        <div
                                            key={idx}
                                            className="bg-gray-700/40 border border-slate-600/40 rounded-lg p-4 flex justify-between items-center"
                                        >
                                            <div className="flex-1">
                                                <p className="text-slate-200 font-semibold">{player.name}</p>
                                                {hints[idx] && (
                                                    <p className="text-amber-300 text-sm mt-1 font-mono">"{hints[idx]}"</p>
                                                )}
                                            </div>
                                            {!usedHints.includes(idx) && (
                                                <button
                                                    onClick={() => giveHint(idx)}
                                                    className="px-3 py-1 bg-amber-500/30 text-amber-300 rounded text-sm 
                          hover:bg-amber-500/50 transition-all font-semibold ml-2"
                                                >
                                                    role
                                                </button>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                <button
                                    onClick={() => setGamePhase("voting")}
                                    className="w-full bg-linear-to-r from-red-600 to-red-700 text-white 
                  font-bold py-3 rounded-lg hover:shadow-lg hover:shadow-red-600/50 
                  transition-all duration-150 text-lg"
                                >
                                    START VOTING
                                </button>
                            </div>
                        </div>
                    )}

                    {gamePhase === "voting" && (
                        <div className="max-w-3xl mx-auto space-y-6">
                            <div className="bg-gray-800/50 border-2 border-slate-700/40 rounded-2xl p-6 sm:p-8
              shadow-lg shadow-gray-900/50">
                                <h2 className="text-2xl font-bold text-red-400 mb-6">🗳️ VOTING ROUND</h2>

                                {voteConfirm === null ? (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {players.map((player, idx) => (
                                            <button
                                                key={idx}
                                                onClick={() => setVoteConfirm(idx)}
                                                className="bg-gray-700/40 border-2 border-slate-600/40 rounded-lg p-4 
                        hover:bg-red-600/40 hover:border-red-500/60 transition-all
                        text-slate-200 font-semibold group"
                                            >
                                                <p className="text-lg group-hover:text-red-300 mb-2">{player.name}</p>
                                                <p className="text-2xl">👤</p>
                                                <p className="text-xs mt-2 text-amber-300">Vote</p>
                                            </button>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        <div className="bg-gray-700/40 border-2 border-amber-500/60 rounded-lg p-6 text-center">
                                            <p className="text-slate-200 text-lg mb-2">Are you sure you want to vote out?</p>
                                            <p className="text-3xl font-bold text-amber-300 mb-4">{players[voteConfirm]?.name}</p>
                                        </div>
                                        <div className="flex gap-4">
                                            <button
                                                onClick={() => setVoteConfirm(null)}
                                                className="flex-1 px-4 py-2 bg-slate-700/40 text-slate-300 
                        rounded-lg hover:bg-slate-600/40 transition-all font-semibold"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                onClick={() => confirmVote(voteConfirm)}
                                                className="flex-1 px-4 py-2 bg-red-600/60 text-red-200 
                        rounded-lg hover:bg-red-600/80 transition-all font-semibold"
                                            >
                                                Confirm Vote
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {gamePhase === "voteResult" && votedOut !== null && (
                        <div className="max-w-2xl mx-auto space-y-6">
                            <div className="bg-gray-800/50 border-2 border-slate-700/40 rounded-2xl p-6 sm:p-8
              shadow-lg shadow-gray-900/50">
                                <h2 className="text-2xl font-bold text-amber-100 mb-8 text-center">Player Eliminated</h2>

                                <div className="flex justify-center mb-8">
                                    <div className="w-64 h-80 bg-linear-to-br from-red-700 to-orange-700 border-4 border-amber-400 rounded-xl flex items-center justify-center flex-col p-6">
                                        <p className="text-5xl mb-4">👤</p>
                                        <p className="text-2xl font-bold text-white text-center mb-4">{allPlayers[votedOut]?.name}</p>
                                        <p className="text-3xl font-bold text-green-300">CIVILIAN</p>
                                    </div>
                                </div>

                                <button
                                    onClick={() => {
                                        const newPlayers = players.filter((_, i) => i !== votedOut);
                                        setPlayers(newPlayers);
                                        setGamePhase("discussion");
                                    }}
                                    className="w-full bg-linear-to-r from-amber-500 to-amber-600 text-gray-950 
                  font-bold py-3 rounded-lg hover:shadow-lg hover:shadow-amber-500/50 
                  transition-all duration-150 text-lg"
                                >
                                    CONTINUE
                                </button>
                            </div>
                        </div>
                    )}

                    {gamePhase === "result" && votedOut !== null && (
                        <div className="max-w-2xl mx-auto space-y-6">
                            <div className="bg-gray-800/50 border-2 border-amber-600/60 rounded-2xl p-6 sm:p-8
              shadow-lg shadow-gray-900/50">
                                <h2 className={`text-3xl font-bold mb-6 text-center ${gameResult.includes("WIN") ? "text-green-400" : "text-red-400"
                                    }`}>
                                    {gameResult}
                                </h2>

                                <div className="bg-gray-700/40 border border-slate-600/40 rounded-lg p-6 space-y-3 mb-6">
                                    <h3 className="text-amber-300 font-bold text-lg">{gameResult.includes("WIN") && !gameResult.includes("Spy") ? "Remaining Players:" : "Final Reveal:"}</h3>
                                    {allPlayers.map((player, idx) => {
                                        const isEliminated = !players.some(p => p.name === player.name);
                                        return (
                                            <div
                                                key={idx}
                                                className={`p-3 rounded-lg ${isEliminated ? "bg-red-600/30 border border-red-500/50 opacity-60" : ""}`}
                                            >
                                                <p className="text-slate-200">
                                                    <span className="font-semibold">{player.name}</span>
                                                    {isEliminated && <span className="text-red-400 font-bold ml-2">(Eliminated)</span>}
                                                    <span className={`ml-2 font-bold ${player.role === "spy" ? "text-red-400" : "text-green-400"}`}>
                                                        {player.role === "spy" ? "🕵️ SPY" : "👤 CIVILIAN"}
                                                    </span>
                                                </p>
                                                {player.word && (
                                                    <p className="text-amber-300 text-sm ml-4 mt-1">Word: {player.word}</p>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>

                                <button
                                    onClick={resetGame}
                                    className="w-full bg-linear-to-r from-amber-500 to-amber-600 text-gray-950 
                  font-bold py-3 rounded-lg hover:shadow-lg hover:shadow-amber-500/50 
                  transition-all duration-150 text-lg"
                                >
                                    PLAY AGAIN
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>



        </div>
    );
};
