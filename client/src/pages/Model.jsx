import React, { useState } from "react";
import {
  MapPin,
  Lightbulb,
  MessageCircle,
  Download,
  Share2,
  Leaf,
  CheckCircle,
  Droplets,
  Thermometer,
  TrendingUp,
  X,
  Upload,
  Camera,
  BarChart3,
  AlertTriangle,
  Zap,
  Crown,
  Lock,
  Users,
  Calendar,
  Target,
  Bug,
  Shield
} from "lucide-react";
import Chatbot from "../components/Chatbot";

const Model = () => {
  const [showChatbot, setShowChatbot] = useState(false);
  const [isPremium, setIsPremium] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);

  const toggleChatbot = () => {
    setShowChatbot(!showChatbot);
  };

  const togglePremium = () => {
    setIsPremium(!isPremium);
  };

  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files);
    setSelectedFiles(prev => [...prev, ...files]);
  };

  const removeFile = (index) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const BasicFeatures = () => (
    <div className="space-y-6">
      {/* Location Advisory */}
      <div className="bg-white rounded-3xl p-6 shadow-lg border-2 border-green-100">
        <h3 className="text-2xl font-bold mb-4 flex items-center space-x-2 text-[rgb(98,111,71)]">
          <MapPin className="w-6 h-6" />
          <span>Location-Based Advisory</span>
        </h3>
        <div className="bg-[rgb(245,236,213)] p-4 rounded-xl">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-[rgb(164,180,101)] flex items-center justify-center">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="font-semibold text-[rgb(98,111,71)]">Punjab Region Detected</p>
              <p className="text-[rgb(164,180,101)]">Climate: Semi-arid • Season: Rabi • Best Crops: Wheat, Mustard, Barley</p>
            </div>
          </div>
        </div>
      </div>

      {/* Basic Soil Tips */}
      <div className="bg-white rounded-3xl p-6 shadow-lg border-2 border-green-100">
        <h3 className="text-2xl font-bold mb-4 flex items-center space-x-2 text-[rgb(98,111,71)]">
          <Lightbulb className="w-6 h-6" />
          <span>Basic Soil Health Tips</span>
        </h3>
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-[rgb(240,187,120)] text-white">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-xs font-bold text-[rgb(240,187,120)]">1</div>
              <p>Rotate crops with legumes like beans and peas for better soil health.</p>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-[rgb(245,236,213)] text-[rgb(98,111,71)]">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 rounded-full bg-[rgb(164,180,101)] flex items-center justify-center text-xs font-bold text-white">2</div>
              <p>Add organic compost to increase soil organic matter.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Weather Alert */}
      <div className="bg-white rounded-3xl p-6 shadow-lg border-2 border-blue-100">
        <h3 className="text-2xl font-bold mb-4 flex items-center space-x-2 text-[rgb(98,111,71)]">
          <Zap className="w-6 h-6" />
          <span>Weather Update</span>
        </h3>
        <div className="bg-blue-50 p-4 rounded-xl border-l-4 border-blue-500">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="w-6 h-6 text-blue-600" />
            <div>
              <p className="font-semibold text-blue-800">Light rain expected tomorrow</p>
              <p className="text-blue-600">Consider delaying irrigation by 2-3 days</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const PremiumFeatures = () => (
    <div className="space-y-6">

      <div className="relative">
        <div className="bg-white rounded-3xl p-6 shadow-lg border-2 border-[rgb(164,180,101)]">
          <div className="absolute -left-4 top-8 w-0 h-0 border-t-8 border-r-8 border-b-8 border-transparent border-r-[rgb(164,180,101)]"></div>
          <div className="flex items-start space-x-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-[rgb(98,111,71)] flex items-center justify-center">
              <span className="text-white text-xs">🤖</span>
            </div>
            <p className="text-lg font-semibold text-[rgb(98,111,71)]">
              "Based on your soil analysis, I recommend these crops for optimal yield!"
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { name: "Wheat", icon: "🌾", yield: "4.2 tons/acre", success: "92%" },
              { name: "Maize", icon: "🌽", yield: "6.8 tons/acre", success: "88%" },
              { name: "Mustard", icon: "🌱", yield: "1.8 tons/acre", success: "85%" }
            ].map((crop, index) => (
              <div key={index} className="text-center p-4 rounded-2xl shadow-md hover:scale-105 transition-transform bg-[rgb(245,236,213)]">
                <div className="text-3xl mb-2">{crop.icon}</div>
                <h4 className="font-bold mb-1 text-[rgb(98,111,71)]">{crop.name}</h4>
                <p className="text-sm mb-1 text-[rgb(164,180,101)]">{crop.yield}</p>
                <div className="flex items-center justify-center space-x-1">
                  <TrendingUp className="w-4 h-4 text-[rgb(240,187,120)]" />
                  <span className="text-sm font-semibold text-[rgb(240,187,120)]">{crop.success}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fertilizer Recommendations */}
      <div className="relative">
        <div className="bg-white rounded-3xl p-6 shadow-lg border-2 border-[rgb(164,180,101)]">
          <div className="absolute -left-4 top-8 w-0 h-0 border-t-8 border-r-8 border-b-8 border-transparent border-r-[rgb(164,180,101)]"></div>
          <div className="flex items-start space-x-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-[rgb(98,111,71)] flex items-center justify-center">
              <span className="text-white text-xs">🤖</span>
            </div>
            <p className="text-lg font-semibold text-[rgb(98,111,71)]">
              "Based on your soil analysis, I recommend these fertilizers for optimal yield!"
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { name: "Ammonium Sulfate & DAP", price: "₹2,000/kg" },
              { name: "Single Super Phosphate", price: "₹1,200/kg" },
              { name: "Muriate of Potash", price: "₹1,800/kg" }
            ].map((fertilizer, index) => (
              <div key={index} className="text-center p-4 rounded-2xl shadow-md hover:scale-105 transition-transform bg-[rgb(245,236,213)]">
                <div className="text-3xl mb-2">💊</div>
                <h4 className="font-bold mb-1 text-[rgb(98,111,71)]">{fertilizer.name}</h4>
                <p className="text-sm text-[rgb(164,180,101)]">{fertilizer.price}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Image Upload Section */}
      <div className="bg-white rounded-3xl p-6 shadow-lg">
        <h3 className="text-2xl font-bold mb-4 flex items-center space-x-2 text-[rgb(98,111,71)]">
          <Camera className="w-6 h-6" />
          <span>Crop Disease Detection</span>
        </h3>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[1, 2, 3, 4].map((num) => (
            <div key={num} className="relative">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                multiple
              />
              <div className="border-2 border-dashed border-[rgb(164,180,101)] rounded-xl p-6 text-center hover:bg-[rgb(245,236,213)] transition-colors">
                <Upload className="w-8 h-8 text-[rgb(164,180,101)] mx-auto mb-2" />
                <p className="text-sm text-[rgb(98,111,71)]">Upload Image {num}</p>
              </div>
            </div>
          ))}
        </div>

        {selectedFiles.length > 0 && (
          <div className="mb-6">
            <h4 className="font-semibold mb-2 text-[rgb(98,111,71)]">Uploaded Files:</h4>
            <div className="flex flex-wrap gap-2">
              {selectedFiles.map((file, index) => (
                <div key={index} className="bg-[rgb(245,236,213)] px-3 py-1 rounded-lg flex items-center space-x-2">
                  <span className="text-sm text-[rgb(98,111,71)]">{file.name}</span>
                  <button onClick={() => removeFile(index)} className="text-red-500 hover:text-red-700">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <div className="flex items-center space-x-3 mb-2">
            <Bug className="w-6 h-6 text-red-600" />
            <p className="font-semibold text-red-800">Pest Detection Results:</p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 text-orange-500" />
              <span className="text-red-700">Aphids detected (Confidence: 87%)</span>
            </div>
            <p className="text-sm text-gray-600 ml-6">OR</p>
            <div className="flex items-center space-x-2">
              <Shield className="w-4 h-4 text-yellow-500" />
              <span className="text-red-700">Mealybugs detected (Confidence: 73%)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Live Soil Data */}
      <div className="bg-white rounded-3xl p-6 shadow-lg">
        <h3 className="text-2xl font-bold mb-6 flex items-center space-x-2 text-[rgb(98,111,71)]">
          <Leaf className="w-6 h-6" />
          <span>Live Soil Data (IoT Sensors)</span>
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="font-semibold text-lg text-[rgb(164,180,101)]">NPK Levels</h4>
            <div className="space-y-3">
              {[
                { name: "Nitrogen", value: "85 ppm", status: "good" },
                { name: "Phosphorus", value: "45 ppm", status: "good" },
                { name: "Potassium", value: "60 ppm", status: "good" }
              ].map((nutrient, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-xl bg-[rgb(245,236,213)]">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="font-medium capitalize">{nutrient.name}</span>
                  </div>
                  <span className="font-bold text-green-600">{nutrient.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-lg text-[rgb(164,180,101)]">Environmental Conditions</h4>
            <div className="space-y-3">
              {[
                { name: "pH Level", value: "6.8", icon: Droplets },
                { name: "Moisture", value: "72%", icon: Droplets },
                { name: "Temperature", value: "24°C", icon: Thermometer }
              ].map((condition, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-xl bg-[rgb(245,236,213)]">
                  <div className="flex items-center space-x-2">
                    <condition.icon className="w-5 h-5 text-[rgb(164,180,101)]" />
                    <span className="font-medium">{condition.name}</span>
                  </div>
                  <span className="font-bold text-[rgb(98,111,71)]">{condition.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* AI Recommendation */}
      <div className="relative">
        <div className="bg-white rounded-3xl p-6 shadow-lg border-2 border-[rgb(240,187,120)]">
          <div className="absolute -left-4 top-8 w-0 h-0 border-t-8 border-r-8 border-b-8 border-transparent border-r-[rgb(240,187,120)]"></div>
          <div className="flex items-start space-x-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-[rgb(240,187,120)] flex items-center justify-center">
              <span className="text-white text-xs">💡</span>
            </div>
            <div>
              <p className="text-lg font-semibold mb-2 text-[rgb(98,111,71)]">
                "Your soil is low in Phosphorus. Here's what I recommend:"
              </p>
              <div className="p-4 rounded-xl bg-[rgb(245,236,213)]">
                <p className="font-medium mb-2 text-[rgb(98,111,71)]">Recommended Action:</p>
                <p className="text-[rgb(164,180,101)]">
                  Add DAP (Diammonium Phosphate) fertilizer - 25kg per acre before sowing
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Premium Location Advisory */}

      <div className="bg-white rounded-3xl p-6 shadow-lg border-2 border-yellow-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-bold flex items-center space-x-2 text-[rgb(98,111,71)]">
            <MapPin className="w-6 h-6" />
            <span>Advanced Location Analytics</span>
          </h3>
          <Crown className="w-6 h-6 text-yellow-500" />
        </div>
        <div className="bg-[rgb(245,236,213)] p-4 rounded-xl">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-[rgb(164,180,101)] flex items-center justify-center">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="font-semibold text-[rgb(98,111,71)]">Punjab Region - Advanced Analysis</p>
              <p className="text-[rgb(164,180,101)]">Microclimate: Optimal • Soil Type: Alluvial • Water Table: 15ft</p>
              <p className="text-[rgb(164,180,101)]">Best Planting Window: Nov 15-30 • Expected Yield: +25% above average</p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Soil Health Analysis */}
      <div className="bg-white rounded-3xl p-6 shadow-lg border-2 border-yellow-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-bold flex items-center space-x-2 text-[rgb(98,111,71)]">
            <Lightbulb className="w-6 h-6" />
            <span>AI-Powered Soil Analysis</span>
          </h3>
          <Crown className="w-6 h-6 text-yellow-500" />
        </div>
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-gradient-to-r from-[rgb(240,187,120)] to-orange-400 text-white">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-xs font-bold text-orange-500">1</div>
              <p>Premium AI detected nitrogen deficiency in sector B. Apply 50kg urea per acre immediately for 15% yield boost.</p>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-gradient-to-r from-[rgb(164,180,101)] to-green-500 text-white">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-xs font-bold text-green-500">2</div>
              <p>Predictive model suggests phosphorus shortage in 3 weeks. Pre-order DAP fertilizer now to save 20%.</p>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-gradient-to-r from-purple-400 to-purple-600 text-white">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-xs font-bold text-purple-500">3</div>
              <p>Satellite imagery shows optimal moisture levels. Perfect time for seed germination phase.</p>
            </div>
          </div>
        </div>
      </div>



      {/* Market Intelligence */}
      <div className="bg-white rounded-3xl p-6 shadow-lg border-2 border-yellow-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-bold flex items-center space-x-2 text-[rgb(98,111,71)]">
            <BarChart3 className="w-6 h-6" />
            <span>Market Intelligence</span>
          </h3>
          <Crown className="w-6 h-6 text-yellow-500" />
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-green-50 p-4 rounded-xl">
            <div className="flex items-center space-x-3">
              <TrendingUp className="w-8 h-8 text-green-600" />
              <div>
                <p className="font-semibold text-green-800">Wheat Prices Rising</p>
                <p className="text-green-600">₹2,450/quintal (+8% this week)</p>
                <p className="text-sm text-green-500">Best selling window: March 2025</p>
              </div>
            </div>
          </div>
          <div className="bg-blue-50 p-4 rounded-xl">
            <div className="flex items-center space-x-3">
              <Target className="w-8 h-8 text-blue-600" />
              <div>
                <p className="font-semibold text-blue-800">Demand Forecast</p>
                <p className="text-blue-600">Export demand up 15%</p>
                <p className="text-sm text-blue-500">Lock contracts now</p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );

  return (
    <div className="min-h-screen bg-[rgb(245,236,213)]">
      <header className="text-center py-12 px-4">
        <h1 className="text-4xl text-[rgb(98,111,71)] md:text-5xl font-bold mb-4">
          Meet Your AI Farming Assistant
        </h1>
        <p className="text-xl md:text-2xl text-[rgb(164,180,101)]">
          KrishiMitra AI – Smart Advice for Smarter Farming
        </p>
      </header>

      <div className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Sidebar */}
          {showChatbot ? (
            <div className="lg:col-span-1">
              <div className="sticky top-8">
                <div className="relative bg-white border-4 border-[rgb(164,180,101)] rounded-3xl p-2 shadow-lg">
                  <button
                    onClick={toggleChatbot}
                    className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-700 transition-colors z-10"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <Chatbot />
                </div>
              </div>
            </div>
          ) : (
            <div className="lg:col-span-1">
              <div className="sticky top-8">
                <div className="relative bg-white border-4 border-[rgb(164,180,101)] rounded-3xl p-8 shadow-lg">
                  {/* AI Avatar */}
                  <div className="text-center mb-6">
                    <div className="relative inline-block">
                      <div className="w-24 h-24 rounded-full bg-[rgb(98,111,71)] mx-auto mb-4 flex items-center justify-center shadow-lg">
                        <div className="w-16 h-16 rounded-full bg-[rgb(164,180,101)] flex items-center justify-center">
                          <div className="flex space-x-2">
                            <div className="w-3 h-3 rounded-full bg-white"></div>
                            <div className="w-3 h-3 rounded-full bg-white"></div>
                          </div>
                        </div>
                      </div>
                      <div className="w-8 h-4 rounded-t-full bg-[rgb(240,187,120)] mx-auto"></div>
                      <Leaf className="w-6 h-6 text-[rgb(164,180,101)] absolute -top-2 -right-2" />
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-[rgb(98,111,71)]">
                      KrishiMitra AI
                    </h3>
                    <p className="text-sm text-[rgb(164,180,101)]">
                      Your Smart Farming Buddy
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-3">
                    <button
                      onClick={toggleChatbot}
                      className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl transition-all hover:scale-105 shadow-md bg-[rgb(98,111,71)] text-white"
                    >
                      <MessageCircle className="w-5 h-5" />
                      <span>Ask AI Chatbot</span>
                    </button>
                    <button className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl transition-all hover:scale-105 shadow-md bg-[rgb(240,187,120)] text-[rgb(98,111,71)]">
                      <Download className="w-5 h-5" />
                      <span>Download Report</span>
                    </button>
                    <button className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl transition-all hover:scale-105 shadow-md bg-[rgb(164,180,101)] text-white">
                      <Share2 className="w-5 h-5" />
                      <span>Share with Expert</span>
                    </button>
                  </div>
                </div>

                {/* Premium Toggle */}
                <div className="mt-6">
                  <button
                    onClick={togglePremium}
                    className={`w-full flex items-center justify-center space-x-2 py-4 px-6 rounded-2xl transition-all hover:scale-105 shadow-lg font-semibold ${isPremium
                      ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white'
                      : 'bg-gradient-to-r from-gray-600 to-gray-700 text-white'
                      }`}
                  >
                    {isPremium ? <Crown className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
                    <span>
                      {isPremium ? 'Premium Features Active' : 'Activate Premium Features'}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Show basic or premium features */}
            {isPremium ? <PremiumFeatures /> : <BasicFeatures />}

            {/* Crop Recommendations */}

          </div>
        </div>
      </div>

      <footer className="py-8 px-4 text-center text-white bg-[rgb(98,111,71)]">
        <p className="text-lg font-semibold">KrishiMitra AI © 2025 – Built by KrishiCoders</p>
        <p className="mt-2 opacity-80">Empowering farmers with intelligent agricultural solutions</p>
      </footer>
    </div>
  );
};

export default Model;