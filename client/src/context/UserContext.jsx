// UserContext.jsx

import React, { useContext } from 'react'
import { createContext, useState, useEffect } from 'react'
import { AuthContextData } from './AuthContext'
import axios from "axios"

export const UserContextData = createContext()
const UserContext = ({ children }) => {
    const [userData, setUserData] = useState(null); // Initialize as null instead of empty string
    let { serverUrl } = useContext(AuthContextData); // Destructure serverUrl from context

    
    const getUser = async () => {
        try {
            console.log('Fetching user data...');
            const response = await axios.get(`${serverUrl}/api/user/getCurrentUser`, { withCredentials: true }); // Added missing slash
            console.log('User data received:', response.data);
            setUserData(response.data);
        } catch (error) {
            console.log('Failed to fetch user data:', error);
            setUserData(null);
        }
    }

    // useEffect(() => {
    //     getUser()
    // }, [])
    let value = {
        userData, setUserData, getUser
    }
    return (
        <UserContextData.Provider value={value}>
            {children}
        </UserContextData.Provider>
    )
}

export default UserContext