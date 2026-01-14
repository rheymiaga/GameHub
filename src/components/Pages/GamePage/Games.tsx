import { Footer } from "../../Footer/Footer"
import { Navbar } from "../../Navbar/Navbar"
import { GamePage } from "./GamePage/GamePage"


export const Games = () => {


    return (
        <>
            <div className="h-full bg-gray-900/20 relative flex flex-col md:flex-row ">
                <Navbar />
                <GamePage />
            </div>

            <Footer />
        </>

    )
}