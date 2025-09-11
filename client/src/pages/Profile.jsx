import React, { useState, useContext, useEffect } from 'react';
import {
  User,
  Mail,
  Edit3,
  FileText,
  LogOut,
  Tractor,
  Sprout,
  TrendingUp,
  Calendar,
  Lightbulb,
  Award,
  Activity
} from 'lucide-react';
import { Link } from "react-router-dom"
import { useNavigate } from 'react-router-dom';

import { AuthContextData } from "../context/AuthContext"
import { UserContextData } from "../context/UserContext"

function Profile() {
  // Handle logout
  const navigate = useNavigate()
  const handleLogout = async () => {
    try {
      await axios.post(`${serverUrl}/api/user/logout`, {}, { withCredentials: true });
      getUser(); // Refresh user data (should clear userData)
      // navigate("/")
      alert('Logged out successfully!');
    } catch (error) {
      console.log('Logout error:', error);
      // Force logout on frontend even if backend fails
      window.location.reload();
    }
  };
  const authContext = useContext(AuthContextData);
  const serverUrl = authContext?.serverUrl || authContext; // Handle object/string context
  const [showNotes, setShowNotes] = useState(false)
  const { getUser, userData, isLoading } = useContext(UserContextData);


  useEffect(() => {
    if (userData && userData._id) {
      setShowNotes(true);
    } else {
      setShowNotes(false);
    }
  }, [userData]);


  const [farmHealthScore] = useState(78);

  const fuserData = {
    name: "राज शर्मा",
    email: "raj.sharma@example.com",
    profilePicture: "/api/placeholder/100/100",
    lastActivity: "2 days ago - Soil Analysis",
    joinDate: "March 2024",
    totalRecommendations: 24,
    cropsGrown: 3
  };


  const tipOfTheDay = "Provide light irrigation to the wheat crop to maintain soil moisture. Today's temperature is 22°C, which is ideal for the crop.";

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F5ECD5' }}>
      {/* Header */}
      <div className="px-4 py-6" style={{ backgroundColor: '#626F47' }}>
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center space-x-4 text-white">
            <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: '#A4B465' }}>
              <Tractor className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">नमस्ते, {userData?.username || fuserData.name}!</h1>
              <p className="text-green-100">Welcome to your farm</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* Profile Card */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <div className="w-24 h-24 rounded-full overflow-hidden" style={{ backgroundColor: '#A4B465' }}>
              <div className="w-full h-full flex items-center justify-center">
                <User className="w-12 h-12 text-white" />
              </div>
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h2 className="text-2xl font-bold" style={{ color: '#626F47' }}>{userData?.username || fuserData.name}</h2>
              <div className="flex items-center justify-center sm:justify-start space-x-2 text-gray-600 mt-2">
                <Mail className="w-4 h-4" />
                <span>{userData?.email || fuserData.email}</span>
              </div>
              <p className="text-sm text-gray-500 mt-2">Joined At: {
                // userData.Date.toLocaleString("en-IN", {
                //   year: "numeric",
                //   month: "long",
                //   day: "numeric",
                //   hour: "2-digit",
                //   minute: "2-digit"
                // }) ||
                fuserData.joinDate} </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex  justify-start flex-1/3 gap-4">
          <Link to={"/notes"}>
            <button className="flex items-center justify-center space-x-2 px-6 py-4 rounded-xl shadow-md text-white font-semibold transition-transform hover:scale-105"
              style={{ backgroundColor: '#A4B465' }}>
              <FileText className="w-5 h-5" />
              <span>View Nottes</span>
            </button>
          </Link>
          <Link>
            <button className="flex items-center justify-center space-x-2 px-6 py-4 rounded-xl shadow-md text-white font-semibold transition-transform hover:scale-105"
              style={{ backgroundColor: '#F0BB78' }}>
              <Edit3 className="w-5 h-5" />
              <span>Edit Profile.</span>
            </button>
          </Link>
          <Link>
            <button onClick={handleLogout} className="flex items-center justify-center space-x-2 px-6 py-4 bg-red-500 rounded-xl shadow-md text-white font-semibold transition-transform hover:scale-105 hover:bg-red-600">
              <LogOut className="w-5 h-5" />
              <span>LogOut</span>
            </button>
          </Link>

        </div>

        {/* Farm Health Score */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: '#A4B465' }}>
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-xl font-bold" style={{ color: '#626F47' }}>Farm Health Score.</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Overall Health</span>
              <span className="font-bold text-2xl" style={{ color: '#626F47' }}>{farmHealthScore}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="h-3 rounded-full transition-all duration-500"
                style={{
                  width: `${farmHealthScore}%`,
                  backgroundColor: farmHealthScore > 70 ? '#A4B465' : farmHealthScore > 40 ? '#F0BB78' : '#ef4444'
                }}
              ></div>
            </div>
            <div className="grid grid-cols-3 gap-4 mt-4">
              <div className="text-center">
                <div className="text-2xl font-bold" style={{ color: '#626F47' }}>{fuserData.totalRecommendations}</div>

                <div className="text-sm text-gray-600">सुझाव प्राप्त</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold" style={{ color: '#626F47' }}>{fuserData.cropsGrown}</div>
                <div className="text-sm text-gray-600">फसलें उगाईं</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold" style={{ color: '#626F47' }}>A+</div>
                <div className="text-sm text-gray-600">ग्रेड</div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Tip of the Day */}
        <div className="rounded-xl shadow-lg p-6" style={{ backgroundColor: '#A4B465' }}>
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: '#F0BB78' }}>
              <Lightbulb className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white">Today's AI Suggestion.</h3>
          </div>
          <p className="text-white text-lg leading-relaxed">{tipOfTheDay}</p>
          <div className="mt-4 flex items-center space-x-2 text-green-100">
            <Sprout className="w-4 h-4" />
            <span className="text-sm">Personalized Suggestions by KrishiMitra AI.</span>
          </div>
        </div>

        {/* Last Activity & Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Last Activity */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: '#F0BB78' }}>
                <Activity className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold" style={{ color: '#626F47' }}>Last Activity</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 rounded-lg" style={{ backgroundColor: '#F5ECD5' }}>
                <Calendar className="w-5 h-5" style={{ color: '#626F47' }} />
                <div>
                  <p className="font-semibold" style={{ color: '#626F47' }}>Soil Analysis</p>
                  <p className="text-sm text-gray-600">{fuserData.lastActivity}</p>

                </div>
              </div>
            </div>
          </div>

          {/* Achievement Badge */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: '#626F47' }}>
                <Award className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold" style={{ color: '#626F47' }}>Achivement</h3>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-3" style={{ backgroundColor: '#A4B465' }}>
                <Tractor className="w-8 h-8 text-white" />
              </div>
              <p className="font-semibold" style={{ color: '#626F47' }}>Smart किसान</p>
              <p className="text-sm text-gray-600">Successful Use of AI Suggestions</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center py-6">
          <p className="text-gray-600">KrishiMitra AI - Your Digital Farming Companion.</p>
        </div>
      </div>
    </div>
  );
}

export default Profile;


