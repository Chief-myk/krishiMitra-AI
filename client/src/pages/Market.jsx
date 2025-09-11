import React, { useState, useEffect, useCallback, useContext } from 'react'
import { TrendingUp, TrendingDown, DollarSign, BarChart3, Globe, Truck, Package, AlertCircle, RefreshCw, MapPin, Calendar, Sprout, Wheat, Apple, Factory, Droplets, Sun, Cloud, Activity, Users, ThermometerSun, CloudRain } from 'lucide-react'
import { commodityPrices, agriculturalIndicators, cropCalendar, recommendations, pestAlerts, } from '../data/marketData'
import { GeoContextData } from '../context/GeoContext'


const Market = () => {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [locationName, setLocationName] = useState("Fetching location...")
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedTimeframe, setSelectedTimeframe] = useState('daily') // Fixed: Added missing state
  const [lastUpdated, setLastUpdated] = useState(new Date())
  const [weatherData, setWeatherData] = useState(null)

const { userLocation, setUserLocation } = useContext(GeoContextData)

  // State for market data (using your imported data as initial state)
  const [marketCommodityPrices, setMarketCommodityPrices] = useState(commodityPrices)
  const [marketAgriculturalIndicators, setMarketAgriculturalIndicators] = useState(agriculturalIndicators)

  // Fixed: Completed the weather data function
  const getWeatherData = useCallback(async (location) => {
    try {
      // Mock weather data - in real app, you'd fetch from weather API
      const mockWeatherData = {
        temperature: 28,
        condition: 'Sunny',
        humidity: 65,
        rainfall: 12.5
      }
      setWeatherData(mockWeatherData)
    } catch (error) {
      console.error('Error fetching weather data:', error)
      setWeatherData(null)
    }
  }, [])

  // Memoize the API calls to prevent unnecessary re-renders

  // Fixed: Completed the fetch market data function
  const fetchMarketData = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000))

      // In a real app, you would fetch from your backend here
      // const response = await fetch('/api/market-data')
      // const data = await response.json()

      // For now, we'll simulate price updates by adding small random changes
      const updatedPrices = commodityPrices.map(commodity => ({
        ...commodity,
        price: commodity.price + (Math.random() - 0.5) * 10,
        change: commodity.change + (Math.random() - 0.5) * 2
      }))

      setMarketCommodityPrices(updatedPrices)
      setLastUpdated(new Date())

    } catch (err) {
      setError("Failed to fetch market data")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [])

  // Initialize data on component mount
  useEffect(() => {
    if(userLocation){

      fetchMarketData()
    }
  }, [userLocation])

  const handleRefresh = () => {
    fetchMarketData()
  }

  const getCommodityIcon = (category) => {
    switch (category) {
      case 'grains': return <Wheat className="w-6 h-6 text-yellow-600" />
      case 'vegetables': return <Apple className="w-6 h-6 text-green-600" />
      case 'spices': return <Sprout className="w-6 h-6 text-orange-600" />
      case 'fertilizers': return <Factory className="w-6 h-6 text-blue-600" />
      case 'oilseeds': return <Droplets className="w-6 h-6 text-purple-600" />
      case 'fiber': return <Package className="w-6 h-6 text-indigo-600" />
      case 'cash_crops': return <DollarSign className="w-6 h-6 text-emerald-600" />
      default: return <Package className="w-6 h-6 text-gray-600" />
    }
  }

  const filteredCommodities = marketCommodityPrices.filter(commodity =>
    selectedCategory === 'all' || commodity.category === selectedCategory
  )

  // Get current month's crop calendar info
  const currentMonth = new Date().getMonth() + 1
  const currentCropInfo = cropCalendar[currentMonth]

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#7E8C54] via-[#9FAF63] to-[#C9D4A7] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-white border-t-transparent mx-auto mb-4"></div>
          <p className="text-white text-xl font-semibold">Loading Market Data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#7E8C54] via-[#9FAF63] to-[#C9D4A7]">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-md border-b border-white/20 top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <BarChart3 className="w-8 h-8 text-white" />
              <div>
                <h1 className="text-2xl font-bold text-white">Agricultural Market Hub</h1>
                <p className="text-white/80 text-sm">Real-time commodity prices & market insights</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-white">
                <MapPin className="w-5 h-5" />
                <span className="font-semibold">{locationName}</span>
              </div>
              {weatherData && (
                <div className="flex items-center space-x-2 text-white bg-white/20 px-3 py-1 rounded-lg">
                  <ThermometerSun className="w-4 h-4" />
                  <span className="text-sm">{weatherData.temperature}°C</span>
                </div>
              )}
              <button
                onClick={handleRefresh}
                className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-lg transition-colors"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Last Updated */}
          <div className="mt-2 flex items-center justify-between">
            <div className="text-white/70 text-sm">
              Last updated: {lastUpdated.toLocaleString()}
            </div>
            {currentCropInfo && (
              <div className="text-white/80 text-sm bg-white/20 px-3 py-1 rounded-lg">
                {currentCropInfo.season} Season • {currentCropInfo.activity} • {currentCropInfo.crops.join(', ')}
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {error && (
          <div className="mb-6 bg-red-500/90 text-white p-4 rounded-lg flex items-center space-x-3">
            <AlertCircle className="w-6 h-6" />
            <span>{error}</span>
          </div>
        )}

        {/* Market Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-green-600 font-semibold">+2.4%</span>
            </div>
            <h3 className="text-lg font-bold text-gray-800">Market Index</h3>
            <p className="text-2xl font-bold text-gray-900">1,247.5</p>
            <p className="text-sm text-gray-600">Overall agricultural index</p>
          </div>

          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Globe className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-blue-600 font-semibold">Active</span>
            </div>
            <h3 className="text-lg font-bold text-gray-800">Markets</h3>
            <p className="text-2xl font-bold text-gray-900">342</p>
            <p className="text-sm text-gray-600">Trading centers active</p>
          </div>

          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-orange-100 rounded-lg">
                <Truck className="w-6 h-6 text-orange-600" />
              </div>
              <span className="text-orange-600 font-semibold">+5.2%</span>
            </div>
            <h3 className="text-lg font-bold text-gray-800">Transport</h3>
            <p className="text-2xl font-bold text-gray-900">₹2,450</p>
            <p className="text-sm text-gray-600">Avg. cost per ton</p>
          </div>

          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-purple-600 font-semibold">Today</span>
            </div>
            <h3 className="text-lg font-bold text-gray-800">Traders</h3>
            <p className="text-2xl font-bold text-gray-900">8,527</p>
            <p className="text-sm text-gray-600">Active participants</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <div className="flex items-center space-x-2">
            <label className="text-white font-semibold">Category:</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-white/90 border border-white/30 rounded-lg px-3 py-2 text-gray-800"
            >
              <option value="all">All Categories</option>
              <option value="grains">Grains & Cereals</option>
              <option value="vegetables">Vegetables</option>
              <option value="spices">Spices</option>
              <option value="oilseeds">Oil Seeds</option>
              <option value="fertilizers">Fertilizers</option>
              <option value="cash_crops">Cash Crops</option>
              <option value="fiber">Fiber</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <label className="text-white font-semibold">Timeframe:</label>
            <select
              value={selectedTimeframe}
              onChange={(e) => setSelectedTimeframe(e.target.value)}
              className="bg-white/90 border border-white/30 rounded-lg px-3 py-2 text-gray-800"
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>
        </div>

        {/* Commodity Prices Table */}
        <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-xl mb-8 overflow-hidden">
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-6">
            <h2 className="text-2xl font-bold text-white mb-2">Live Commodity Prices</h2>
            <p className="text-green-100">Real-time market rates for agricultural products</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Commodity</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Current Price</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Change</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Volume</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Trend</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredCommodities.map((commodity, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-3">
                        {getCommodityIcon(commodity.category)}
                        <div>
                          <div className="text-sm font-medium text-gray-900">{commodity.name}</div>
                          <div className="text-sm text-gray-500 capitalize">{commodity.category}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-lg font-bold text-gray-900">₹{commodity.price.toFixed(2)}</div>
                      <div className="text-sm text-gray-500">{commodity.unit}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${commodity.change > 0
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                        }`}>
                        {commodity.change > 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                        {commodity.change > 0 ? '+' : ''}{commodity.change.toFixed(1)}%
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {commodity.volume}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Activity className={`w-5 h-5 ${commodity.change > 0 ? 'text-green-500' : 'text-red-500'}`} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Agricultural Indicators */}
        <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-xl mb-8">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6">
            <h2 className="text-2xl font-bold text-white mb-2">Agricultural Indicators</h2>
            <p className="text-blue-100">Key economic indicators affecting agriculture</p>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {marketAgriculturalIndicators.map((indicator, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-800 text-sm">{indicator.title}</h3>
                    <span className={`text-xs px-2 py-1 rounded ${indicator.change > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                      {indicator.change > 0 ? '+' : ''}{indicator.change}%
                    </span>
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">{indicator.value}</div>
                  <div className="text-xs text-gray-500">{indicator.period}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Weather Impact and Pest Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-xl">
            <div className="bg-gradient-to-r from-yellow-500 to-orange-500 p-6">
              <h3 className="text-xl font-bold text-white mb-2">Weather Impact</h3>
              <p className="text-yellow-100">How weather affects commodity prices</p>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Sun className="w-5 h-5 text-yellow-600" />
                  <span className="text-sm font-medium">Sunny Weather</span>
                </div>
                <span className="text-green-600 font-semibold">+2.1% wheat</span>
              </div>

              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <CloudRain className="w-5 h-5 text-blue-600" />
                  <span className="text-sm font-medium">Monsoon Season</span>
                </div>
                <span className="text-red-600 font-semibold">-1.5% onions</span>
              </div>

              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Droplets className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium">Good Rainfall</span>
                </div>
                <span className="text-green-600 font-semibold">+3.2% rice</span>
              </div>
            </div>
          </div>

          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-xl">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6">
              <h3 className="text-xl font-bold text-white mb-2">Market Alerts</h3>
              <p className="text-purple-100">Important updates and notifications</p>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-start space-x-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-red-800">Price Alert</p>
                  <p className="text-xs text-red-600">Onion prices increased by 8.7% due to supply shortage</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                <TrendingUp className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-green-800">Market Opportunity</p>
                  <p className="text-xs text-green-600">Cotton prices showing strong upward trend</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <Calendar className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-blue-800">Upcoming Event</p>
                  <p className="text-xs text-blue-600">Agricultural policy announcement scheduled for next week</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pest Alerts Section */}
        <div className="mt-8 bg-white/95 backdrop-blur-sm rounded-xl shadow-xl">
          <div className="bg-gradient-to-r from-red-500 to-pink-500 p-6">
            <h3 className="text-xl font-bold text-white mb-2">Pest & Disease Alerts</h3>
            <p className="text-red-100">Current pest threats and recommended treatments</p>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {Object.entries(pestAlerts).map(([crop, alerts]) => (
                <div key={crop} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-3">
                    {getCommodityIcon(crop === 'rice' || crop === 'wheat' ? 'grains' : 'vegetables')}
                    <h4 className="font-semibold text-gray-800 capitalize">{crop}</h4>
                  </div>
                  <div className="space-y-3">
                    {alerts.map((alert, index) => (
                      <div key={index} className={`p-3 rounded-lg ${alert.severity === 'High' ? 'bg-red-50 border border-red-200' :
                          alert.severity === 'Medium' ? 'bg-yellow-50 border border-yellow-200' :
                            'bg-green-50 border border-green-200'
                        }`}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-800">{alert.pest}</span>
                          <span className={`text-xs px-2 py-1 rounded-full ${alert.severity === 'High' ? 'bg-red-100 text-red-800' :
                              alert.severity === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-green-100 text-green-800'
                            }`}>
                            {alert.severity}
                          </span>
                        </div>
                        <p className="text-xs text-gray-600 mb-1">Treatment: {alert.treatment}</p>
                        <p className="text-xs text-gray-500">Season: {alert.season}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Fertilizer Recommendations */}
        <div className="mt-8 bg-white/95 backdrop-blur-sm rounded-xl shadow-xl">
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-6">
            <h3 className="text-xl font-bold text-white mb-2">Soil-Based Fertilizer Recommendations</h3>
            <p className="text-green-100">Customized fertilizer suggestions based on soil type</p>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {Object.entries(recommendations).map(([soilType, rec]) => (
                <div key={soilType} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center space-x-2 mb-4">
                    <Factory className="w-5 h-5 text-green-600" />
                    <h4 className="font-semibold text-gray-800 capitalize">{soilType} Soil</h4>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-medium text-gray-600">Primary Fertilizer</label>
                      <p className="text-sm text-gray-800 font-medium">{rec.primary}</p>
                    </div>

                    <div>
                      <label className="text-xs font-medium text-gray-600">Secondary</label>
                      <p className="text-sm text-gray-800">{rec.secondary}</p>
                    </div>

                    <div>
                      <label className="text-xs font-medium text-gray-600">Organic Option</label>
                      <p className="text-sm text-gray-800">{rec.organic}</p>
                    </div>

                    <div className="pt-2 border-t border-gray-200">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-medium text-gray-600">NPK Ratio</span>
                        <span className="text-xs text-gray-800 font-mono">{rec.npk_ratio}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-medium text-gray-600">Application Rate</span>
                        <span className="text-xs text-gray-800">{rec.application_rate}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Crop Calendar for Current Month */}
        {currentCropInfo && (
          <div className="mt-8 bg-white/95 backdrop-blur-sm rounded-xl shadow-xl">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-500 p-6">
              <h3 className="text-xl font-bold text-white mb-2">Current Month Crop Calendar</h3>
              <p className="text-indigo-100">Agricultural activities for {new Date().toLocaleString('default', { month: 'long' })}</p>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200">
                  <h4 className="font-semibold text-blue-800 mb-2 flex items-center">
                    <Calendar className="w-5 h-5 mr-2" />
                    Season
                  </h4>
                  <p className="text-lg font-bold text-blue-900">{currentCropInfo.season}</p>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
                  <h4 className="font-semibold text-green-800 mb-2 flex items-center">
                    <Sprout className="w-5 h-5 mr-2" />
                    Main Activity
                  </h4>
                  <p className="text-lg font-bold text-green-900">{currentCropInfo.activity}</p>
                </div>

                <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-4 rounded-lg border border-yellow-200">
                  <h4 className="font-semibold text-yellow-800 mb-2 flex items-center">
                    <Wheat className="w-5 h-5 mr-2" />
                    Focus Crops
                  </h4>
                  <div className="space-y-1">
                    {currentCropInfo.crops.map((crop, index) => (
                      <span key={index} className="inline-block bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-sm mr-1 mb-1">
                        {crop}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-white/10 backdrop-blur-md border-t border-white/20 mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            <div>
              <h4 className="text-white font-semibold mb-2">Market Data</h4>
              <p className="text-white/70 text-sm">Updates every 15 minutes during market hours</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-2">Coverage</h4>
              <p className="text-white/70 text-sm">500+ markets across India</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-2">Support</h4>
              <p className="text-white/70 text-sm">24/7 agricultural assistance</p>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-white/20 text-center">
            <p className="text-white/80">Market data provided by AgniAPI • Designed for farmers</p>

          </div>
        </div>
      </footer>
    </div>
  )
}

export default Market