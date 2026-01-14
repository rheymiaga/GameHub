import game1 from '../../assets/thumbnails/game1.png'
import game2 from '../../assets/thumbnails/game2.png'
import game3 from '../../assets/thumbnails/game3.png'

export const gameData = [
    {
        id: 'Game-1',
        name: 'Memory Game',
        img: game1,
        alt: 'Game 1 Thumbnail',
        to: '/MemoryGame',
        desc: 'Test your focus and sharpen your mind in this fun memory challenge where every match counts.',
        status: 'Play',
        color: 'bg-linear-to-tr from-green-600 via-green-200 to-green-500',
        iconColor: 'text-green-400'

    },
    {
        id: 'Game-2',
        name: 'Guess The Spy',
        img: game2,
        alt: 'Game 2 Thumbnail',
        to: '/GuessTheSpy',
        desc: 'Trust no one, question everything—blend in or be exposed in the ultimate game of deception.',
        status: 'Play',
        color: 'bg-linear-to-tr from-green-600 via-green-200 to-green-500',
        iconColor: 'text-green-400'
    },
    {
        id: 'Game-3',
        name: 'Chamber',
        img: game3,
        alt: 'Game 3 Thumbnail',
        to: '/games',
        desc: 'Escape the haunted chamber filled with puzzles, traps, and secrets waiting to be uncovered.',
        status: 'Coming Soon...',
        color: 'bg-linear-to-tr from-red-600 via-red-200 to-red-500',
        iconColor: 'text-red-400'
    },
]
