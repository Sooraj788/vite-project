import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import UserContext from "../UserContext";

function Profile() {

    const Navigate = useNavigate();
    const { user, setUser } = useContext(UserContext);

    const handleLogin = () => {
        Navigate("/Home");
    };

    return (
        <>  <div className="w-86">
            <div className=" flex flex-col items-center gap-8 m-8">
                <div className="card bg-blue-400 w-96 shadow-sm">
                    <figure>
                        <img
                            src="https://images.unsplash.com/photo-1591337676887-a217a6970a8a?q=80&w=2080&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                            alt="Shoes" />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">{user}</h2>
                        <p>2nd year Bsc IT</p>
                        <div className="card-actions justify-end">
                            <button className="btn btn-soft btn-accent" onClick={() =>
                                setUser(user === "sooraj" ? "Samsoong" : "sooraj")
                            }>Change user</button>
                        </div>
                    </div>
                </div>

                <button onClick={handleLogin} className="btn btn-primary bg-blue-400 ">Go To Home</button>
            </div>
            </div>
        </>
    );
};

export default Profile;