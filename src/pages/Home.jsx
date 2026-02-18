import Layout from "../components/Layout";
import Navbar from "../components/Navbar";
import ShinyText from "../components/Shinytext";
import { useContext } from "react";
import UserContext from "../UserContext";
import Profile from "../pages/Profile";

function Home() {
    const { user, setUser } = useContext(UserContext);

    return (
        <>
            
            <div className="navbar bg-blue-600 shadow-sm">
                <a className="btn btn-ghost text-xl">Header  Helloo , {user}</a>
            </div>
            <Profile/>
            
            <ShinyText
                text="✨ Shiny Text Effect"
                speed={2}
                delay={0}
                color="#b5b5b5"
                shineColor="#ffffff"
                spread={120}
                direction="left"
                yoyo={false}
                pauseOnHover={false}
                disabled={false}
            /><br></br>
            <button className="btn btn-soft btn-accent" onClick={() =>
                setUser(user === "sooraj" ? "Samsoong" : "sooraj")
            }>Change user</button>
            

        </>
    );
}

export default Home