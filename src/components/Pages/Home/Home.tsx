import { Footer } from "../../Footer/Footer"
import { Navbar } from "../../Navbar/Navbar"
import { HomePage } from "./HomePage/HomePage"



export const Home = () => {


    return (
        <>


            <div className="h-full bg-gray-900/20 relative flex flex-col md:flex-row ">
                <Navbar />
                <HomePage />
            </div>
            <Footer />
        </>
    )
} 