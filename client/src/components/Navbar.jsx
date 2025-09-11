import React, { useContext, useState, useEffect } from 'react';
import { TreePalm } from 'lucide-react'
import { ShoppingCart, Search, Menu, X, User } from "lucide-react";
import { UserContextData } from "../context/UserContext";
import { AuthContextData } from '../context/AuthContext';
import axios from 'axios';
import { Link } from "react-router-dom"
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const authContext = useContext(AuthContextData);
  const serverUrl = authContext?.serverUrl || authContext; // Handle object/string context
  const [showNotes, setShowNotes] = useState(false)
  const { getUser, userData, isLoading } = useContext(UserContextData);
  
  // Helper function to get user display info
  const getUserDisplayInfo = () => {
    if (!userData) return null;
    return userData;
  };

  useEffect(() => {
    if (userData && userData._id) { // Check if userData exists and has _id
      setShowNotes(true);
    } else {
      setShowNotes(false);
    }
  }, [userData]);
  
  const userInfo = getUserDisplayInfo();

 

  return (
    <>
      <nav className="bg-white bg-opacity-90 backdrop-blur-sm py-4 px-6 shadow-md">
        <div className="container mx-auto flex justify-around items-center">
          <div className="flex items-center">
            <div className="w-10 h-10 text-[#618618] "><TreePalm size={35}/></div>
            <span className="text-2xl font-bold text-[#626F47]">
              krishiMitra Ai
            </span>
          </div>
          <div className="hidden md:flex space-x-8">
            <Link to={"/"} className="text-[#626F47] hover:text-[#F4D5A3] font-medium">Home</Link>
            <Link to={"/market"} className="text-[#626F47] hover:text-[#F4D5A3] font-medium">Market</Link>
            <Link to={"/weather"} className="text-[#626F47] hover:text-[#F4D5A3] font-medium">Weather</Link>
            <Link to={"/about"} className="text-[#626F47] hover:text-[#F4D5A3] font-medium">About</Link>
            <Link to={"/help"} className="text-[#626F47] hover:text-[#F4D5A3] font-medium">Help</Link>
            <Link to={"/community"} className="text-[#626F47] hover:text-[#F4D5A3] font-medium">Community</Link>
          </div>
          <div className='flex gap-6 items-center'>
            <button className="bg-[#626F47] hover:bg-[#38441f] text-white px-4 py-2 rounded-lg font-medium transition duration-300">
              <Link to={"/model"}>
                Get Started
              </Link>
            </button>
            
            {showNotes ? (
              <>
                  <Link to={"/profile"}>
                <button className="bg-[#626F47] cursor-pointer hover:bg-[#38441f] text-white px-6 py-2 rounded-lg font-medium transition duration-300">
                    Welcome, {userData?.username || 'User'}!
                </button>
                  </Link>
              </>
            ) : (
                <Link to={"/auth"}>
              <button className="bg-[#626F47] cursor-pointer hover:bg-[#38441f] text-white px-8 py-2 rounded-lg font-medium transition duration-300">
                  Login
              </button>
                </Link>
            )}
          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar