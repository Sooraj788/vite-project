import { Link } from "react-router-dom";
import { useContext } from "react";
import UserContext from "../UserContext";

function Navbar() {
    const [user,setUser] = useContext(UserContext);
    return (
        <>
            <div className="navbar bg-blue-900 shadow-sm">
                <div className="flex-1">
                    <a className="btn btn-ghost text-xl">Header {user}</a>
                </div>
                <div className="flex-none">
                    <ul className="menu menu-horizontal px-1">
                        <li><a><Link to="/">Home</Link></a></li>
                        <li>
                            <a><Link to="/About">About</Link></a>
                        </li>
                        <li><a><Link to="/Profile">Profile</Link></a></li>
                    </ul>
                </div>
            </div>

        </>
    );
}

export default Navbar