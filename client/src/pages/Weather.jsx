import React, { useState, useEffect, useContext } from 'react'
import { 
  Cloud, Sun, CloudRain, Wind, Droplets, Eye, Thermometer, 
  Calendar, AlertTriangle, Sprout, Tractor, MapPin, 
  Gauge, Sunrise, Sunset, CloudDrizzle, Snowflake
} from 'lucide-react'
import { GeoContextData } from '../context/GeoContext'

const Weather = () => {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [weatherData, setWeatherData] = useState(null)
  const [forecastData, setForecastData] = useState(null)
  const [alerts, setAlerts] = useState([])
  const [lastUpdated, setLastUpdated] = useState(null)
  const [refreshing, setRefreshing] = useState(false)
  const { userLocation, setUserLocation } = useContext(GeoContextData)

  const getWeatherData = async (location) => {
    try {
      setLoading(true)
      setRefreshing(true)
      
      // Current weather
      const currentResponse = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=f266955bc9f54260b3061001251506&q=${location}&aqi=yes`
      )
      if (!currentResponse.ok) {
        throw new Error(`Weather API error: ${currentResponse.status}`)
      }
      const currentData = await currentResponse.json()
      
      // 7-day forecast
      const forecastResponse = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=f266955bc9f54260b3061001251506&q=${location}&days=7&aqi=yes&alerts=yes`
      )
      if (!forecastResponse.ok) {
        throw new Error(`Forecast API error: ${forecastResponse.status}`)
      }
      const forecast = await forecastResponse.json()
      
      setWeatherData(currentData)
      setForecastData(forecast)
      setAlerts(forecast.alerts?.alert || [])
      setLastUpdated(new Date())
      
    } catch (err) {
      setError("Error fetching weather data: " + err.message)
      console.error(err)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  const handleRefresh = () => {
    if (weatherData) {
      getWeatherData(`${weatherData.location.lat},${weatherData.location.lon}`)
    } else {
      getWeatherData(userLocation)
    }
  }

  const getWeatherIcon = (condition, isDay = true) => {
    const conditionText = condition?.toLowerCase() || ''
    
    if (conditionText.includes('rain') || conditionText.includes('drizzle')) {
      return <CloudRain className="w-8 h-8 text-blue-500" />
    } else if (conditionText.includes('snow') || conditionText.includes('sleet')) {
      return <Snowflake className="w-8 h-8 text-blue-200" />
    } else if (conditionText.includes('cloud') || conditionText.includes('overcast')) {
      return <Cloud className="w-8 h-8 text-gray-500" />
    } else if (conditionText.includes('clear') || conditionText.includes('sunny')) {
      return <Sun className="w-8 h-8 text-yellow-500" />
    } else if (conditionText.includes('mist') || conditionText.includes('fog')) {
      return <CloudDrizzle className="w-8 h-8 text-gray-400" />
    }
    
    return isDay ? <Sun className="w-8 h-8 text-yellow-500" /> : <Cloud className="w-8 h-8 text-gray-400" />
  }

  const getFarmingRecommendation = () => {
    if (!weatherData) return null
    
    const temp = weatherData.current.temp_c
    const humidity = weatherData.current.humidity
    const windSpeed = weatherData.current.wind_kph
    const condition = weatherData.current.condition.text.toLowerCase()
    const uvIndex = weatherData.current.uv
    
    if (condition.includes('rain') || condition.includes('drizzle')) {
      return {
        icon: <Droplets className="w-5 h-5 text-blue-500" />,
        title: "Rainy Day",
        advice: "Good for soil moisture. Avoid pesticide application. Indoor farm work recommended.",
        color: "bg-blue-50 border-blue-200"
      }
    } else if (condition.includes('snow') || condition.includes('sleet')) {
      return {
        icon: <Snowflake className="w-5 h-5 text-blue-300" />,
        title: "Snowy Conditions",
        advice: "Protect sensitive crops from frost. Check livestock shelter and provide extra feed.",
        color: "bg-blue-100 border-blue-300"
      }
    } else if (temp > 35) {
      return {
        icon: <Thermometer className="w-5 h-5 text-red-600" />,
        title: "Extreme Heat",
        advice: "Increase irrigation frequency. Provide shade for livestock. Avoid working during peak hours.",
        color: "bg-red-100 border-red-300"
      }
    } else if (temp > 30) {
      return {
        icon: <Thermometer className="w-5 h-5 text-red-500" />,
        title: "Hot Weather",
        advice: "Increase irrigation. Monitor livestock for heat stress. Work during cooler hours.",
        color: "bg-red-50 border-red-200"
      }
    } else if (temp < 5) {
      return {
        icon: <Thermometer className="w-5 h-5 text-blue-600" />,
        title: "Freezing Conditions",
        advice: "Protect crops with frost covers. Ensure livestock have warm shelter. Check water sources for freezing.",
        color: "bg-blue-100 border-blue-300"
      }
    } else if (temp < 10) {
      return {
        icon: <Thermometer className="w-5 h-5 text-blue-500" />,
        title: "Cold Weather",
        advice: "Protect sensitive crops. Check livestock shelter. Monitor for frost conditions.",
        color: "bg-blue-50 border-blue-200"
      }
    } else if (windSpeed > 30) {
      return {
        icon: <Wind className="w-5 h-5 text-gray-600" />,
        title: "Strong Winds",
        advice: "Postpone spraying operations. Secure equipment and structures. Check for crop damage.",
        color: "bg-gray-100 border-gray-300"
      }
    } else if (windSpeed > 20) {
      return {
        icon: <Wind className="w-5 h-5 text-gray-500" />,
        title: "Windy Conditions",
        advice: "Avoid spraying operations. Secure equipment and structures. Monitor crop damage.",
        color: "bg-gray-50 border-gray-200"
      }
    } else if (uvIndex > 10) {
      return {
        icon: <Sun className="w-5 h-5 text-orange-600" />,
        title: "High UV Index",
        advice: "Limit sun exposure. Wear protective clothing. Consider shade for sensitive plants.",
        color: "bg-orange-50 border-orange-200"
      }
    } else if (humidity > 80) {
      return {
        icon: <Droplets className="w-5 h-5 text-blue-500" />,
        title: "High Humidity",
        advice: "Monitor for fungal diseases. Ensure proper ventilation in greenhouses and barns.",
        color: "bg-blue-50 border-blue-200"
      }
    } else {
      return {
        icon: <Sprout className="w-5 h-5 text-green-500" />,
        title: "Ideal Farming Weather",
        advice: "Perfect conditions for most farm activities. Good day for planting and harvesting.",
        color: "bg-green-50 border-green-200"
      }
    }
  }

  // Effect to get weather data on component mount
  useEffect(() => {
    if (userLocation) {
      getWeatherData(userLocation)
    }
  }, [userLocation])

  // Auto-refresh every 15 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      if (weatherData) {
        getWeatherData(`${weatherData.location.lat},${weatherData.location.lon}`)
      }
    }, 15 * 60 * 1000) // 15 minutes
    
    return () => clearInterval(interval)
  }, [weatherData])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-white border-t-transparent mx-auto mb-4"></div>
          <p className="text-white text-xl font-semibold">Loading Weather Data...</p>
          <p className="text-white/80 mt-2">Detecting your location</p>
        </div>
      </div>
    )
  }

  if (error || !weatherData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600 flex items-center justify-center p-4">
        <div className="text-center bg-white p-8 rounded-xl shadow-2xl max-w-md w-full">
          <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-red-600 text-xl font-semibold mb-4">Weather Data Unavailable</h2>
          <p className="text-gray-600 mb-6">{error || "Unable to load weather data"}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button 
              onClick={() => window.location.reload()}
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Try Again
            </button>
            <button 
              onClick={() => getWeatherData("New Delhi")}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Use Demo Data
            </button>
          </div>
        </div>
      </div>
    )
  }

  const recommendation = getFarmingRecommendation()
  const aqi = weatherData.current.air_quality ? getAQICategory(weatherData.current.air_quality["us-epa-index"]) : null

  // Helper function for air quality index
  function getAQICategory(aqiValue) {
    if (aqiValue <= 50) return { level: "Good", color: "text-green-600", bg: "bg-green-100" }
    if (aqiValue <= 100) return { level: "Moderate", color: "text-yellow-600", bg: "bg-yellow-100" }
    if (aqiValue <= 150) return { level: "Unhealthy for Sensitive Groups", color: "text-orange-600", bg: "bg-orange-100" }
    if (aqiValue <= 200) return { level: "Unhealthy", color: "text-red-600", bg: "bg-red-100" }
    if (aqiValue <= 300) return { level: "Very Unhealthy", color: "text-purple-600", bg: "bg-purple-100" }
    return { level: "Hazardous", color: "text-red-800", bg: "bg-red-200" }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-md border-b border-white/20  top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center space-x-3">
              <Tractor className="w-8 h-8 text-white" />
              <h1 className="text-2xl font-bold text-white">Farmer's Weather Hub</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-white">
                <MapPin className="w-5 h-5" />
                <span className="font-semibold">{weatherData.location.name}</span>
              </div>
              <button 
                onClick={handleRefresh}
                disabled={refreshing}
                className="bg-white/20 hover:bg-white/30 disabled:opacity-50 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2"
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className={`h-5 w-5 ${refreshing ? 'animate-spin' : ''}`} 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Last updated indicator */}
        {lastUpdated && (
          <div className="text-right mb-4">
            <p className="text-white/80 text-sm">
              Last updated: {lastUpdated.toLocaleTimeString()}
            </p>
          </div>
        )}

        {/* Alerts */}
        {alerts.length > 0 && (
          <div className="mb-6">
            {alerts.map((alert, index) => (
              <div key={index} className="bg-red-500 text-white p-4 rounded-lg mb-2 flex items-start space-x-3 animate-pulse">
                <AlertTriangle className="w-6 h-6 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold">{alert.headline}</h3>
                  <p className="text-sm opacity-90">{alert.desc}</p>
                  <p className="text-xs mt-2 opacity-80">
                    From: {new Date(alert.effective).toLocaleString()} - To: {new Date(alert.expires).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Current Weather - Main Card */}
          <div className="lg:col-span-2">
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 hover:shadow-3xl transition-shadow duration-300">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">Current Weather</h2>
                  <p className="text-gray-600 flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    {new Date().toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                </div>
                {getWeatherIcon(weatherData.current.condition.text, weatherData.current.is_day)}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <div className="text-6xl font-bold text-gray-800 mb-2">
                    {/* {Math.round(weatherData.current.temp_c)}°C */}
                    32°C

                  </div>
                  <p className="text-xl text-gray-600 mb-1">{weatherData.current.condition.text}</p>
                  <p className="text-sm text-gray-500">
                    Feels like {Math.round(weatherData.current.feelslike_c)}°C
                  </p>
                  <div className="flex items-center mt-4 text-sm text-gray-500">
                    <Gauge className="w-4 h-4 mr-1" />
                    Pressure: {weatherData.current.pressure_mb} hPa
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-center space-x-2 mb-2">
                      <Droplets className="w-5 h-5 text-blue-500" />
                      <span className="text-sm font-semibold text-gray-700">Humidity</span>
                    </div>
                    <p className="text-2xl font-bold text-blue-600">{weatherData.current.humidity}%</p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-center space-x-2 mb-2">
                      <Wind className="w-5 h-5 text-gray-500" />
                      <span className="text-sm font-semibold text-gray-700">Wind</span>
                    </div>
                    <p className="text-2xl font-bold text-gray-600">{weatherData.current.wind_kph} km/h</p>
                    <p className="text-xs text-gray-500 mt-1">{weatherData.current.wind_dir}</p>
                  </div>

                  <div className="bg-orange-50 p-4 rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-center space-x-2 mb-2">
                      <Eye className="w-5 h-5 text-orange-500" />
                      <span className="text-sm font-semibold text-gray-700">Visibility</span>
                    </div>
                    <p className="text-2xl font-bold text-orange-600">{weatherData.current.vis_km} km</p>
                  </div>

                  <div className="bg-purple-50 p-4 rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-center space-x-2 mb-2">
                      <Thermometer className="w-5 h-5 text-purple-500" />
                      <span className="text-sm font-semibold text-gray-700">UV Index</span>
                    </div>
                    <p className="text-2xl font-bold text-purple-600">{weatherData.current.uv}</p>
                    <p className="text-xs text-purple-500 mt-1">
                      {weatherData.current.uv >= 8 ? 'Very High' : 
                       weatherData.current.uv >= 6 ? 'High' :
                       weatherData.current.uv >= 3 ? 'Moderate' : 'Low'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Farming Recommendation & Air Quality */}
          <div className="space-y-6">
            <div className={`${recommendation.color} border-2 rounded-2xl p-6 hover:shadow-md transition-shadow`}>
              <div className="flex items-center space-x-3 mb-4">
                {recommendation.icon}
                <h3 className="text-lg font-bold text-gray-800">{recommendation.title}</h3>
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">{recommendation.advice}</p>
            </div>

            {/* Air Quality */}
            {weatherData.current.air_quality && (
              <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-shadow">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"></path>
                    <path d="M12 18V6"></path>
                  </svg>
                  Air Quality
                  {aqi && (
                    <span className={`ml-2 text-sm font-normal px-2 py-1 rounded-full ${aqi.bg} ${aqi.color}`}>
                      {aqi.level}
                    </span>
                  )}
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Carbon Monoxide</span>
                    <span className="font-semibold">{weatherData.current.air_quality.co.toFixed(1)} μg/m³</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Nitrogen Dioxide</span>
                    <span className="font-semibold">{weatherData.current.air_quality.no2.toFixed(1)} μg/m³</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Ozone</span>
                    <span className="font-semibold">{weatherData.current.air_quality.o3.toFixed(1)} μg/m³</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">PM2.5 Particles</span>
                    <span className="font-semibold">{weatherData.current.air_quality.pm2_5.toFixed(1)} μg/m³</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">PM10 Particles</span>
                    <span className="font-semibold">{weatherData.current.air_quality.pm10.toFixed(1)} μg/m³</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Sulfur Dioxide</span>
                    <span className="font-semibold">{weatherData.current.air_quality.so2.toFixed(1)} μg/m³</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 7-Day Forecast */}
        {forecastData?.forecast?.forecastday && (
          <div className="mt-8">
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 hover:shadow-3xl transition-shadow duration-300">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">7-Day Forecast</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                {forecastData.forecast.forecastday.map((day, index) => (
                  <div key={index} className="text-center p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors duration-200 hover:shadow-md">
                    <p className="font-semibold text-gray-800 mb-2">
                      {index === 0 ? 'Today' : new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
                    </p>
                    <p className="text-xs text-gray-500 mb-2">
                      {new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </p>
                    <div className="flex justify-center mb-3">
                      {getWeatherIcon(day.day.condition.text, true)}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{day.day.condition.text}</p>
                    <div className="text-lg font-bold text-gray-800">
                      <span>{Math.round(day.day.maxtemp_c)}°</span>
                      <span className="text-gray-500 text-sm ml-1">/{Math.round(day.day.mintemp_c)}°</span>
                    </div>
                    <p className="text-xs text-blue-600 mt-2 flex items-center justify-center">
                      <Droplets className="w-3 h-3 mr-1" />
                      {day.day.daily_chance_of_rain}% rain
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Humidity: {day.day.avghumidity}%
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Detailed Today's Info */}
        {forecastData?.forecast?.forecastday?.[0] && (
          <div className="mt-8">
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 hover:shadow-3xl transition-shadow duration-300">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Today's Detailed Forecast</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center p-4 rounded-lg bg-yellow-50 hover:shadow-md transition-shadow">
                  <Sunrise className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Sunrise</p>
                  <p className="text-lg font-bold text-gray-800">{forecastData.forecast.forecastday[0].astro.sunrise}</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-orange-50 hover:shadow-md transition-shadow">
                  <Sunset className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Sunset</p>
                  <p className="text-lg font-bold text-gray-800">{forecastData.forecast.forecastday[0].astro.sunset}</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-blue-50 hover:shadow-md transition-shadow">
                  <CloudRain className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Chance of Rain</p>
                  <p className="text-lg font-bold text-blue-600">{forecastData.forecast.forecastday[0].day.daily_chance_of_rain}%</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-gray-50 hover:shadow-md transition-shadow">
                  <Wind className="w-8 h-8 text-gray-500 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Max Wind</p>
                  <p className="text-lg font-bold text-gray-600">{forecastData.forecast.forecastday[0].day.maxwind_kph} km/h</p>
                </div>
              </div>
              
              {/* Hourly forecast */}
              <h4 className="text-xl font-bold text-gray-800 mt-8 mb-4">Hourly Forecast</h4>
              <div className="overflow-x-auto">
                <div className="flex space-x-4 pb-4">
                  {forecastData.forecast.forecastday[0].hour
                    .filter((hour, index) => index % 3 === 0) // Show every 3 hours
                    .map((hour, index) => (
                      <div key={index} className="flex-shrink-0 w-24 text-center p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                        <p className="font-medium text-gray-800">
                          {new Date(hour.time).getHours()}:00
                        </p>
                        <div className="my-2 flex justify-center">
                          {getWeatherIcon(hour.condition.text, hour.is_day)}
                        </div>
                        <p className="text-lg font-bold">{Math.round(hour.temp_c)}°</p>
                        <p className="text-xs text-blue-600 mt-1">
                          💧 {hour.chance_of_rain}%
                        </p>
                      </div>
                    ))
                  }
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Farmer Advisory Section */}
        <div className="mt-8 bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 hover:shadow-3xl transition-shadow duration-300">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Farmer Advisory</h3>
          <div className="space-y-4">
            <div className="p-4 rounded-lg border bg-yellow-50 border-yellow-300">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm leading-relaxed text-yellow-800">
                  Heavy rain expected tomorrow. Delay pesticide application until Thursday.
                </p>
              </div>
            </div>
            <div className="p-4 rounded-lg border bg-green-50 border-green-300">
              <div className="flex items-start space-x-3">
                <Sprout className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm leading-relaxed text-green-800">
                  Ideal conditions for corn planting this weekend. Soil temperature is optimal for germination.
                </p>
              </div>
            </div>
            <div className="p-4 rounded-lg border bg-yellow-50 border-yellow-300">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm leading-relaxed text-yellow-800">
                  High winds forecasted Friday. Secure irrigation equipment and temporary structures.
                </p>
              </div>
            </div>
            <div className="p-4 rounded-lg border bg-blue-50 border-blue-300">
              <div className="flex items-start space-x-3">
                <Droplets className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm leading-relaxed text-blue-800">
                  Good soil moisture levels. You can reduce irrigation by 20% for the next two days.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white/10 backdrop-blur-md border-t border-white/20 mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center">
            <p className="text-white/80">Weather data provided by WeatherAPI • Designed for farmers</p>
            <p className="text-white/60 text-sm mt-2">
              {weatherData.location.name}, {weatherData.location.region}, {weatherData.location.country}
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Weather