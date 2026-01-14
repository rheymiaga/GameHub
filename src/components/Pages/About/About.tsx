import { Navbar } from "../../Navbar/Navbar"
import { AboutPage } from "./AboutPage/AboutPage"
import { Footer } from "../../Footer/Footer"


export const About = () => {


    return (
        <>
            <div className="h-full bg-gray-900/20 relative flex flex-col md:flex-row ">
                <Navbar />
                <AboutPage />
            </div>
            <Footer />
        </>
    )
} 