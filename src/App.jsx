
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from 'react'
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About'
import Profile from './pages/Profile';
import Footer from './components/Footer'
import ShinyText from './components/Shinytext';
import UserContext from './UserContext';
import UserCard from './components/UserCard';
import Users from './components/Users';


function App() {

  const [user, setUser] = useState("sooraj");

  return (

    <>
      {/* <BrowserRouter>
        <Navbar />
        
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About/>} />
          <Route path='/Profile' element={<Profile />} />
          
        </Routes>
        
        
      </BrowserRouter> */}

        <UserContext.Provider value={{ user, setUser }}>
          {/* <Navbar/> */}

          {/* <Profile/> */}
        </UserContext.Provider>
        <Users/>

    </>
  );
}

export default App
