
// middleware/location.js
const express = require('express');

async function getLocation(req, res) {
    const { lat, lon } = req.query;
    
    if (!lat || !lon) {
        return res.status(400).json({ error: "Latitude and longitude are required" });
    }
    
    try {
        const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`
        );
        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.error('Location fetch error:', error);
        res.status(500).json({ error: "Failed to fetch location" });
    }
}

module.exports = { getLocation };