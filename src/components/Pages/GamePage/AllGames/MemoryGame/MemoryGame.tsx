import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Card from "./Cards/Card";
import type { Card as CardType } from "./MemoryGameUtils/MemoryTypes";
import { createDeck } from "./MemoryGameUtils/Emojis";
import { FaArrowLeft } from "react-icons/fa";
import { FadeUp } from "../../../../../utils/FadeUp";
import { GiExitDoor } from "react-icons/gi";

import { IoGameController } from "react-icons/io5";


const BOARD_SIZES = [12, 16, 20]; // easy/medium/hard

function useTimer(running: boolean) {
    const [seconds, setSeconds] = useState(0);
    useEffect(() => {
        if (!running) return;
        const id = setInterval(() => setSeconds((s) => s + 1), 1000);
        return () => clearInterval(id);
    }, [running]);
    return { seconds, reset: () => setSeconds(0) };
}

export const MemoryGame = () => {
    const navigate = useNavigate();
    const [gameStarted, setGameStarted] = useState(false);
    const [size, setSize] = useState<number>(16);
    const [deck, setDeck] = useState<CardType[]>(() => createDeck(size));
    const [choiceOne, setChoiceOne] = useState<CardType | null>(null);
    const [choiceTwo, setChoiceTwo] = useState<CardType | null>(null);
    const [disabled, setDisabled] = useState(false);
    const [moves, setMoves] = useState(0);
    const [started, setStarted] = useState(false);

    const allMatched = useMemo(() => deck.every((c) => c.matched), [deck]);
    const { seconds, reset } = useTimer(started && !allMatched);

    // Handle choices and matching
    useEffect(() => {
        if (!choiceOne || !choiceTwo) return;
        setDisabled(true);
        if (choiceOne.value === choiceTwo.value) {
            setDeck((prev) =>
                prev.map((c) =>
                    c.value === choiceOne.value ? { ...c, matched: true } : c
                )
            );
        }
        setTimeout(() => {
            setChoiceOne(null);
            setChoiceTwo(null);
            setDisabled(false);
        }, 650);
        setMoves((m) => m + 1);
    }, [choiceOne, choiceTwo]);

    // Start timer on first flip
    useEffect(() => {
        if ((choiceOne || choiceTwo) && !started) setStarted(true);
    }, [choiceOne, choiceTwo, started]);

    function handleSelect(card: CardType) {
        if (disabled) return;
        if (card === choiceOne || card.matched) return;
        choiceOne ? setChoiceTwo(card) : setChoiceOne(card);
    }

    function resetGame(newSize = size) {
        setSize(newSize);
        setDeck(createDeck(newSize));
        setChoiceOne(null);
        setChoiceTwo(null);
        setDisabled(false);
        setMoves(0);
        reset();
        setStarted(false);
    }

    const flippedIds = new Set<number>([
        ...(choiceOne ? [choiceOne.id] : []),
        ...(choiceTwo ? [choiceTwo.id] : []),
    ]);

    if (!gameStarted) {
        return (
            <div className="min-h-screen bg-linear-to-r from-slate-950 via-purple-950 to-slate-950 text-slate-100 overflow-hidden flex items-center justify-center">
                {/* Animated background grid */}
                <div className="fixed inset-0 opacity-10">
                    <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(139, 92, 246, 0.1) 25%, rgba(139, 92, 246, 0.1) 26%, transparent 27%, transparent 74%, rgba(139, 92, 246, 0.1) 75%, rgba(139, 92, 246, 0.1) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(139, 92, 246, 0.1) 25%, rgba(139, 92, 246, 0.1) 26%, transparent 27%, transparent 74%, rgba(139, 92, 246, 0.1) 75%, rgba(139, 92, 246, 0.1) 76%, transparent 77%, transparent)', backgroundSize: '50px 50px' }}></div>
                </div>

                <div className="relative z-10 text-center px-4 w-full">
                    <FadeUp duration={0.8}>
                        <h1 className="text-5xl md:text-7xl font-black tracking-wider mb-6 bg-linear-to-r from-cyan-400 via-purple-400 to-pink-400 text-transparent bg-clip-text drop-shadow-lg animate-pulse">
                            ⟨ MEMORY MATCH ⟩
                        </h1>
                    </FadeUp>

                    <FadeUp duration={0.8} delay={0.2}>
                        <p className="text-xl md:text-2xl text-purple-300 mb-12 font-semibold">
                            Test your memory with space-themed challenges
                        </p>
                    </FadeUp>

                    <FadeUp duration={0.8} delay={0.4}>
                        <div className="flex flex-col sm:flex-row gap-6 justify-center mb-8">
                            <div className="bg-purple-900/30 border border-purple-500/50 rounded-lg px-6 py-3">
                                <label htmlFor="start-size" className="text-cyan-300 font-bold block mb-3">Select Difficulty:</label>
                                <select
                                    id="start-size"
                                    value={size}
                                    onChange={(e) => setSize(Number(e.target.value))}
                                    className="bg-slate-900 border border-cyan-500/50 text-cyan-300 px-3 py-2 rounded focus:outline-none w-max focus:border-cyan-400 font-bold"
                                >
                                    <option value={12}>Easy - 12 cards (6 pairs)</option>
                                    <option value={16}>Medium - 16 cards (8 pairs)</option>
                                    <option value={20}>Hard - 20 cards (10 pairs)</option>
                                </select>
                            </div>
                        </div>
                    </FadeUp>

                    <FadeUp duration={0.8} delay={0.6}>
                        <div className="flex flex-col sm:flex-row gap-6 justify-center">
                            <button
                                onClick={() => {
                                    setDeck(createDeck(size));
                                    setGameStarted(true);
                                    setChoiceOne(null);
                                    setChoiceTwo(null);
                                    setMoves(0);
                                    setStarted(false);
                                }}
                                className="rounded-lg bg-linear-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 px-8 py-4 
                            cursor-pointer font-black text-lg flex items-center justify-center gap-3 shadow-lg shadow-cyan-500/50 hover:shadow-cyan-400/70 transition-all duration-300 transform hover:scale-105"
                            >
                                <span className="text-2xl">
                                    <IoGameController />
                                </span>
                                <span className="text-white">START GAME</span>
                            </button>
                            <button
                                onClick={() => navigate("/games ")}
                                className="rounded-lg bg-linear-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 px-8 py-4 
                            cursor-pointer font-black text-lg flex items-center justify-center gap-3 shadow-lg shadow-red-500/50 hover:shadow-red-400/70 transition-all duration-300 transform hover:scale-105"
                            >
                                <span className="text-2xl">
                                    <GiExitDoor />
                                </span>
                                <span className="text-white">EXIT</span>
                            </button>
                        </div>
                    </FadeUp>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-linear-to-b from-slate-950 via-purple-950 to-slate-950 text-slate-100 overflow-hidden">
            {/* Animated background grid */}
            <div className="fixed inset-0 opacity-10">
                <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(139, 92, 246, 0.1) 25%, rgba(139, 92, 246, 0.1) 26%, transparent 27%, transparent 74%, rgba(139, 92, 246, 0.1) 75%, rgba(139, 92, 246, 0.1) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(139, 92, 246, 0.1) 25%, rgba(139, 92, 246, 0.1) 26%, transparent 27%, transparent 74%, rgba(139, 92, 246, 0.1) 75%, rgba(139, 92, 246, 0.1) 76%, transparent 77%, transparent)', backgroundSize: '50px 50px' }}></div>
            </div>
            <FadeUp duration={0.8} delay={0.6}>
                <div className="relative max-w-5xl mx-auto px-4 py-8">

                    <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-12">
                        <button
                            onClick={() => navigate("/games ")}
                            className="rounded-md bg-linear-to-r w-max from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 px-4 py-2 
                        cursor-pointer font-bold flex items-center gap-2 group shadow-lg shadow-cyan-500/50 hover:shadow-cyan-400/70 transition-all duration-300"
                        >
                            <span className="group-hover:animate-slide-left text-lg">
                                <FaArrowLeft />
                            </span>
                            <span className="text-white">Back to Game Page</span>
                        </button>
                        <h1 className="text-3xl sm:text-4xl text-center font-black tracking-wider bg-linear-to-r from-cyan-400 via-purple-400 to-pink-400 text-transparent bg-clip-text drop-shadow-lg">
                            ⟨ MEMORY MATCH ⟩
                        </h1>

                        <div className="flex flex-wrap items-center gap-3">
                            <div className="flex items-center gap-2 bg-purple-900/30 border border-cyan-500/50 rounded-lg px-3 py-2">
                                <label htmlFor="size" className="text-sm text-cyan-300 font-semibold">Board:</label>
                                <select
                                    id="size"
                                    value={size}
                                    onChange={(e) => resetGame(Number(e.target.value))}
                                    className="bg-slate-900 border border-purple-500/50 text-cyan-300 px-2 py-1 rounded focus:outline-none focus:border-cyan-400 font-bold"
                                >
                                    {BOARD_SIZES.map((s) => (
                                        <option key={s} value={s}>
                                            {s} cards
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <button
                                onClick={() => resetGame()}
                                className="rounded-md bg-linear-to-r from-pink-600 to-red-600 hover:from-pink-500 cursor-pointer hover:to-red-500 px-4 py-2 font-bold text-white shadow-lg shadow-pink-500/50 hover:shadow-pink-400/70 transition-all duration-300"
                            >
                                ⟲ Restart
                            </button>
                        </div>
                    </header>

                    <FadeUp duration={0.8}>
                        <section className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4 sm:gap-5 mb-8 p-6 bg-slate-900/20 border-2 border-cyan-500/30 rounded-xl shadow-2xl shadow-cyan-500/20">
                            {deck.map((card) => (
                                <Card
                                    key={card.id}
                                    card={card}
                                    flipped={card.matched || flippedIds.has(card.id)}
                                    disabled={disabled}
                                    onClick={() => handleSelect(card)}
                                />
                            ))}
                        </section>
                    </FadeUp>

                    <FadeUp duration={0.8} delay={0.2}>
                        <footer className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 bg-linear-to-r from-purple-900/30 to-cyan-900/30 border-2 border-purple-500/50 rounded-xl">
                            <div className="flex items-center gap-4 flex-wrap">
                                <div className="rounded-md bg-slate-900/50 border border-cyan-500/50 px-4 py-2 shadow-lg shadow-cyan-500/20">
                                    <span className="text-cyan-300 font-bold text-sm">⟨ MOVES ⟩</span> <span className="font-black text-lg text-cyan-400 ml-2">{moves}</span>
                                </div>
                                <div className="rounded-md bg-slate-900/50 border border-purple-500/50 px-4 py-2 shadow-lg shadow-purple-500/20">
                                    <span className="text-purple-300 font-bold text-sm">⟨ TIME ⟩</span> <span className="font-black text-lg text-purple-400 ml-2">{seconds}s</span>
                                </div>
                                <div className="rounded-md bg-slate-900/50 border border-pink-500/50 px-4 py-2 shadow-lg shadow-pink-500/20">
                                    <span className="text-pink-300 font-bold text-sm">⟨ PAIRS ⟩</span>{" "}
                                    <span className="font-black text-lg text-pink-400 ml-2">
                                        {deck.filter((c) => c.matched).length / 2} / {deck.length / 2}
                                    </span>
                                </div>
                            </div>

                            {allMatched && (
                                <div className="rounded-lg bg-linear-to-r from-green-600 to-emerald-600 text-white px-6 py-3 font-black text-lg shadow-xl shadow-green-500/50 animate-pulse">
                                    ⟨ VICTORY ⟩ {moves} moves • {seconds}s
                                </div>
                            )}
                        </footer>
                    </FadeUp>
                </div>
            </FadeUp>
        </div>
    );
};

