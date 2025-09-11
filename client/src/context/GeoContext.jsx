// GeoContext.jsx (React component)
import axios from 'axios';
import React, { createContext, useState, useEffect, useCallback } from 'react';

export const GeoContextData = createContext();

const GeoContext = ({ children }) => {
    const [userLocation, setUserLocation] = useState("New Delhi");
    const [error, setError] = useState(null);
    
    // You need to define serverUrl or get it from environment/config
    const serverUrl = 'http://localhost:3000';

    const getCurrentLocation = useCallback(async () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const { latitude, longitude } = position.coords;
                    try {
                        // Fixed: Added lat and lon parameters, and await for axios call
                        const res = await axios.get(
                            `${serverUrl}/api/user/getLocation?lat=${latitude}&lon=${longitude}`, 
                            { withCredentials: true }
                        );
                        const data = res.data; // axios response data is in res.data, not res.json()

                        const location =
                            data?.address?.city ||
                            data?.address?.town ||
                            data?.address?.village ||
                            data?.address?.state ||
                            "Unknown Location";

                        setUserLocation(location);
                        setError(null); // Clear any previous errors
                    } catch (err) {
                        console.error('Error fetching location:', err);
                        setError("Error fetching location data");
                        setUserLocation("New Delhi");
                    }
                },
                (error) => {
                    console.error('Geolocation error:', error);
                    setError("Location access denied. Using default location.");
                    setUserLocation("New Delhi");
                },
                { 
                    timeout: 10000, 
                    enableHighAccuracy: false,
                    maximumAge: 300000 // Cache position for 5 minutes
                }
            );
        } else {
            setError("Geolocation not supported");
            setUserLocation("New Delhi");
        }
    }, [serverUrl]);

    useEffect(() => {
        getCurrentLocation();
    }, [getCurrentLocation]);

    return (
        <GeoContextData.Provider value={{ 
            userLocation, 
            setUserLocation, 
            error, 
            getCurrentLocation // Expose function to manually refresh location
        }}>
            {children}
        </GeoContextData.Provider>
    );
};

export default GeoContext;