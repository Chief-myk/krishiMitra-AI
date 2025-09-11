import React, { useState, useContext } from 'react';
import { 
  Eye, EyeOff, Mail, Lock, ArrowRight, Chrome, Facebook, 
  Bot, Sprout, Phone
} from 'lucide-react';
import axios from 'axios';
import { AuthContextData } from '../context/AuthContext';
import { UserContextData } from '../context/UserContext';
import { auth, provider } from '../utils/Firebase';
import { signInWithPopup } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  // Separate states for sign in and sign up
  const [signInData, setSignInData] = useState({
    email: '',
    password: ''
  });
  
  const [signUpData, setSignUpData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    mobile: ''
  });
  
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState('signin');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  let { getUser } = useContext(UserContextData);
  const authContext = useContext(AuthContextData);
  const navigate = useNavigate();

  // Extract the actual serverUrl from the context object
  const serverUrl = authContext?.serverUrl || authContext;

  // Debug: Log context values
  React.useEffect(() => {
    // console.log('AuthContext full object:', authContext);
    // console.log('Extracted serverUrl:', serverUrl);
    // console.log('UserContext getUser:', getUser);
  }, [authContext, serverUrl, getUser]);

  const validateSignInForm = () => {
    const newErrors = {};
    
    if (!signInData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(signInData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!signInData.password) {
      newErrors.password = 'Password is required';
    } else if (signInData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateSignUpForm = () => {
    const newErrors = {};
    
    if (!signUpData.username) {
      newErrors.username = 'Username is required';
    }
    
    if (!signUpData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(signUpData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!signUpData.password) {
      newErrors.password = 'Password is required';
    } else if (signUpData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (signUpData.password !== signUpData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (signUpData.mobile && !/^\d{10}$/.test(signUpData.mobile)) {
      newErrors.mobile = 'Mobile number must be 10 digits';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleSignInChange = (e) => {
    const { name, value } = e.target;
    setSignInData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSignUpChange = (e) => {
    const { name, value } = e.target;
    setSignUpData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    try {
      if (validateSignInForm()) {
        setIsSubmitting(true);
        const result = await axios.post(`${serverUrl}/api/user/login`, signInData, { 
          withCredentials: true 
        });
        console.log('Sign in successful:', result.data);
        getUser();
        navigate("/");
        setIsSubmitting(false);
        alert('Sign in successful!');
      }
    } catch (err) {
      console.log('Sign in error:', err);
      setIsSubmitting(false);
      alert(err.response?.data?.message || 'Sign in failed!');
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    try {
      if (validateSignUpForm()) {
        setIsSubmitting(true);
        const registrationData = {
          username: signUpData.username,
          email: signUpData.email,
          password: signUpData.password,
          mobile: signUpData.mobile || "0000000000"
        };
        const result = await axios.post(`${serverUrl}/api/user/register`, registrationData, { 
          withCredentials: true 
        });
        console.log('Registration successful:', result.data);
        getUser();
        navigate("/");
        setIsSubmitting(false);
        alert('Registration successful!');
      }
    } catch (err) {
      console.log('Registration error:', err);
      setIsSubmitting(false);
      alert(err.response?.data?.message || 'Registration failed!');
    }
  };

  const googleSignUp = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const formData = {
        username: result.user.displayName,
        email: result.user.email,
      }
      const response = await axios.post(`${serverUrl}/api/user/google-signup`, formData, { 
        withCredentials: true 
      });
      console.log('Google sign up successful:', response.data);
      getUser();
      navigate("/");
    } catch (err) {
      console.log('Google sign up error:', err);
      alert('Google sign up failed!');
    }
  }

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setErrors({}); // Clear errors when switching tabs
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5ECD5] via-[#F5ECD5] to-[#A4B465] flex items-center justify-center p-4">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 text-[#626F47]">
          <Sprout size={60} />
        </div>
        <div className="absolute top-32 right-16 text-[#626F47]">
          <Bot size={50} />
        </div>
        <div className="absolute top-70 left-60 text-[#626F47]">
          <Bot size={50} />
        </div>
        <div className="absolute bottom-20 left-20 text-[#626F47]">
          <Sprout size={40} />
        </div>
        <div className="absolute bottom-32 right-10 text-[#626F47]">
          <Bot size={70} />
        </div>
      </div>

      <div className="w-full max-w-md relative">
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-white/20">
          <div className="text-center mb-8">
            <div className="flex justify-center items-center space-x-2 mb-3">
              <div className="bg-[#626F47] p-2 rounded-full">
                <Bot size={24} className="text-white" />
              </div>
              <h1 className="text-2xl font-bold text-[#626F47]">KrishiMitra AI</h1>
            </div>
            <p className="text-[#626F47]/70 text-sm">Smart Farming Solutions</p>
          </div>
          
          <div className="flex bg-[#F5ECD5] rounded-lg p-1 mb-6">
            <button 
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all duration-300 ${activeTab === 'signin' ? 'bg-white text-[#626F47] shadow-sm' : 'text-[#626F47]/70 hover:text-[#626F47]'}`}
              onClick={() => handleTabChange('signin')}
            >
              Sign In
            </button>
            <button 
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all duration-300 ${activeTab === 'signup' ? 'bg-white text-[#626F47] shadow-sm' : 'text-[#626F47]/70 hover:text-[#626F47]'}`}
              onClick={() => handleTabChange('signup')}
            >
              Sign Up
            </button>
          </div>
          
          {/* Sign In Form */}
          {activeTab === 'signin' && (
            <form className="space-y-4" onSubmit={handleSignIn}>
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#626F47]">Email Address</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#626F47]/50" />
                  <input 
                    type="email" 
                    name="email" 
                    className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#A4B465] focus:border-transparent outline-none transition-all duration-200 bg-white/80 ${
                      errors.email ? 'border-red-500' : 'border-[#A4B465]/30'
                    }`}
                    placeholder="Enter your email" 
                    value={signInData.email}
                    onChange={handleSignInChange}
                  />
                </div>
                {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#626F47]">Password</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#626F47]/50" />
                  <input 
                    type={showPassword ? "text" : "password"} 
                    name="password" 
                    className={`w-full pl-10 pr-12 py-3 border rounded-lg focus:ring-2 focus:ring-[#A4B465] focus:border-transparent outline-none transition-all duration-200 bg-white/80 ${
                      errors.password ? 'border-red-500' : 'border-[#A4B465]/30'
                    }`}
                    placeholder="Enter your password" 
                    value={signInData.password}
                    onChange={handleSignInChange}
                  />
                  <button 
                    type="button" 
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#626F47]/50 hover:text-[#626F47] transition-colors"
                    onClick={togglePasswordVisibility}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && <p className="text-red-500 text-xs">{errors.password}</p>}
              </div>
              
              <div className="flex items-center justify-between">
                <label className="flex items-center space-x-2 text-sm text-[#626F47]">
                  <input 
                    type="checkbox" 
                    name="rememberMe" 
                    className="w-4 h-4 text-[#A4B465] border-[#A4B465]/30 rounded focus:ring-[#A4B465] focus:ring-2"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <span>Remember me</span>
                </label>
                <button type="button" className="text-sm text-[#F0BB78] hover:text-[#F0BB78]/80 transition-colors">
                  Forgot Password?
                </button>
              </div>
              
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-[#626F47] to-[#A4B465] hover:from-[#A4B465] hover:to-[#626F47] text-white py-3 px-4 rounded-lg font-medium flex items-center justify-center space-x-2 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>{isSubmitting ? 'Signing In...' : 'Sign In'}</span>
                {!isSubmitting && <ArrowRight size={18} />}
              </button>
            </form>
          )}

          {/* Sign Up Form */}
          {activeTab === 'signup' && (
            <form className="space-y-4" onSubmit={handleSignUp}>
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#626F47]">Username</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#626F47]/50" />
                  <input 
                    type="text" 
                    name="username" 
                    className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#A4B465] focus:border-transparent outline-none transition-all duration-200 bg-white/80 ${
                      errors.username ? 'border-red-500' : 'border-[#A4B465]/30'
                    }`}
                    placeholder="Enter your username" 
                    value={signUpData.username}
                    onChange={handleSignUpChange}
                  />
                </div>
                {errors.username && <p className="text-red-500 text-xs">{errors.username}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-[#626F47]">Email Address</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#626F47]/50" />
                  <input 
                    type="email" 
                    name="email" 
                    className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#A4B465] focus:border-transparent outline-none transition-all duration-200 bg-white/80 ${
                      errors.email ? 'border-red-500' : 'border-[#A4B465]/30'
                    }`}
                    placeholder="Enter your email" 
                    value={signUpData.email}
                    onChange={handleSignUpChange}
                  />
                </div>
                {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-[#626F47]">Mobile Number (Optional)</label>
                <div className="relative">
                  <Phone size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#626F47]/50" />
                  <input 
                    type="tel" 
                    name="mobile" 
                    className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#A4B465] focus:border-transparent outline-none transition-all duration-200 bg-white/80 ${
                      errors.mobile ? 'border-red-500' : 'border-[#A4B465]/30'
                    }`}
                    placeholder="Enter your mobile number" 
                    value={signUpData.mobile}
                    onChange={handleSignUpChange}
                  />
                </div>
                {errors.mobile && <p className="text-red-500 text-xs">{errors.mobile}</p>}
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#626F47]">Password</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#626F47]/50" />
                  <input 
                    type={showPassword ? "text" : "password"} 
                    name="password" 
                    className={`w-full pl-10 pr-12 py-3 border rounded-lg focus:ring-2 focus:ring-[#A4B465] focus:border-transparent outline-none transition-all duration-200 bg-white/80 ${
                      errors.password ? 'border-red-500' : 'border-[#A4B465]/30'
                    }`}
                    placeholder="Enter your password" 
                    value={signUpData.password}
                    onChange={handleSignUpChange}
                  />
                  <button 
                    type="button" 
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#626F47]/50 hover:text-[#626F47] transition-colors"
                    onClick={togglePasswordVisibility}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && <p className="text-red-500 text-xs">{errors.password}</p>}
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#626F47]">Confirm Password</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#626F47]/50" />
                  <input 
                    type={showPassword ? "text" : "password"} 
                    name="confirmPassword" 
                    className={`w-full pl-10 pr-12 py-3 border rounded-lg focus:ring-2 focus:ring-[#A4B465] focus:border-transparent outline-none transition-all duration-200 bg-white/80 ${
                      errors.confirmPassword ? 'border-red-500' : 'border-[#A4B465]/30'
                    }`}
                    placeholder="Confirm your password" 
                    value={signUpData.confirmPassword}
                    onChange={handleSignUpChange}
                  />
                </div>
                {errors.confirmPassword && <p className="text-red-500 text-xs">{errors.confirmPassword}</p>}
              </div>
              
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-[#626F47] to-[#A4B465] hover:from-[#A4B465] hover:to-[#626F47] text-white py-3 px-4 rounded-lg font-medium flex items-center justify-center space-x-2 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>{isSubmitting ? 'Signing Up...' : 'Sign Up'}</span>
                {!isSubmitting && <ArrowRight size={18} />}
              </button>
            </form>
          )}
          
          <div className="flex items-center my-6">
            <div className="flex-1 border-t border-[#A4B465]/30"></div>
            <span className="px-3 text-sm text-[#626F47]/60">or continue with</span>
            <div className="flex-1 border-t border-[#A4B465]/30"></div>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={googleSignUp}
              className="flex items-center justify-center space-x-2 py-3 px-4 border border-[#A4B465]/30 rounded-lg hover:bg-[#F5ECD5]/50 transition-all duration-200 group"
            >
              <Chrome size={18} className="text-red-500 group-hover:scale-110 transition-transform" />
              <span className="text-sm text-[#626F47]">Google</span>
            </button>
            <button className="flex items-center justify-center space-x-2 py-3 px-4 border border-[#A4B465]/30 rounded-lg hover:bg-[#F5ECD5]/50 transition-all duration-200 group">
              <Facebook size={18} className="text-blue-600 group-hover:scale-110 transition-transform" />
              <span className="text-sm text-[#626F47]">Facebook</span>
            </button>
          </div>
          
          <div className="text-center mt-6">
            <p className="text-sm text-[#626F47]/70">
              {activeTab === 'signin' ? "Don't have an account? " : "Already have an account? "}
              <button 
                className="text-[#F0BB78] hover:text-[#F0BB78]/80 font-medium transition-colors"
                onClick={() => handleTabChange(activeTab === 'signin' ? 'signup' : 'signin')}
              >
                {activeTab === 'signin' ? 'Sign Up' : 'Sign In'}
              </button>
            </p>
          </div>
        </div>
        
        <div className="text-center mt-6">
          <p className="text-sm text-[#626F47]/60">
            KrishiMitra AI © 2025 – Built by <span className="font-medium text-[#626F47]">KrishiCoders</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;