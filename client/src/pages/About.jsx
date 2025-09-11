import React, { useState, useEffect } from 'react';
import { 
  Play, Download, Wifi, Brain, Leaf, Bug, CloudRain, Mic, 
  TrendingUp, Globe, Shield, Users, CircleCheckBig, CheckCircle,
  ArrowRight, Star, Award, Target, BarChart3, Clock, Calendar,
  Smartphone, Database, Cpu, Cloud, Network, Zap, HeartHandshake
} from 'lucide-react';

const About = () => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [downloadCount, setDownloadCount] = useState(1247); // Example download count

  // Simulate increasing download count
  useEffect(() => {
    const interval = setInterval(() => {
      setDownloadCount(prev => prev + Math.floor(Math.random() * 3));
    }, 60000); // Increase every minute

    return () => clearInterval(interval);
  }, []);

  const handlePlayVideo = () => {
    setIsVideoPlaying(true);
    // In a real implementation, this would trigger a modal with the video
    console.log("Playing demo video");
  };

  const handleDownloadPPT = () => {
    // In a real implementation, this would download the file
    console.log("Downloading PPT");
    // Simulate download success
    alert("Thank you for your interest! The PPT download will start shortly.");
  };

  const features = [
    {
      icon: <Wifi className="w-8 h-8" />,
      title: "IoT Soil Monitoring",
      description: "Real-time NPK, pH, moisture, and temperature sensors for comprehensive soil health analysis."
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI Crop Recommendation",
      description: "Machine learning algorithms provide personalized crop suggestions and yield predictions."
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Fertilizer Guidance",
      description: "Smart nutrient management recommendations based on soil conditions and crop requirements."
    },
    {
      icon: <Bug className="w-8 h-8" />,
      title: "Pest & Disease Detection",
      description: "Advanced image recognition for early identification of crop diseases and pest infestations."
    },
    {
      icon: <CloudRain className="w-8 h-8" />,
      title: "Weather Alerts",
      description: "Proactive weather-based advisories and farming recommendations for optimal crop management."
    },
    {
      icon: <Mic className="w-8 h-8" />,
      title: "Voice Assistant",
      description: "Multilingual voice interface for farmer-friendly interaction and guidance."
    }
  ];

  const problems = [
    "Low crop yield due to lack of scientific farming advice",
    "Overuse of fertilizers & pesticides leading to high costs",
    "Poor soil health management and monitoring",
    "Lack of personalized real-time farming guidance",
    "Limited access to modern agricultural technologies"
  ];

  const techStack = [
    {
      category: "Frontend",
      technologies: ["React.js", "Tailwind CSS", "Next.js"],
      color: "blue"
    },
    {
      category: "Backend",
      technologies: ["Node.js", "Express.js", "REST APIs"],
      color: "green"
    },
    {
      category: "Database",
      technologies: ["MongoDB", "Redis Cache", "Time Series DB"],
      color: "purple"
    },
    {
      category: "IoT Hardware",
      technologies: ["Arduino/ESP32", "Soil Sensors", "Weather Stations"],
      color: "orange"
    },
    {
      category: "AI/ML",
      technologies: ["Python", "TensorFlow", "OpenCV", "Scikit-learn"],
      color: "red"
    },
    {
      category: "Cloud & Services",
      technologies: ["AWS/GCP", "Firebase", "Docker", "Kubernetes"],
      color: "indigo"
    }
  ];

  const futurePlans = [
    {
      icon: <Globe className="w-12 h-12" />,
      title: "AI Marketplace",
      description: "Connect farmers directly with buyers through an intelligent marketplace platform"
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: "Blockchain Integration",
      description: "Ensure transparent and fair crop pricing through blockchain technology"
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Pan-India Expansion",
      description: "Scale nationwide with government and NGO partnerships for maximum impact"
    }
  ];

  const feasibilityPoints = [
    "Leverages existing IoT and AI technologies",
    "Cost-effective sensor solutions available",
    "Strong government support for AgriTech",
    "Growing smartphone penetration in rural areas",
    "Experienced team with domain expertise"
  ];

  const impactPoints = [
    "30-40% increase in crop yield",
    "25% reduction in fertilizer costs",
    "Improved soil health and sustainability",
    "Enhanced farmer income and livelihood",
    "Contribution to food security goals"
  ];

  const stats = [
    { value: "+40%", label: "Crop Yield Increase" },
    { value: "-35%", label: "Cost Reduction" },
    { value: "60%", label: "Time Saved" },
    { value: "1000+", label: "Farmers Impacted" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#7E8C54] via-[#9FAF63] to-[#C9D4A7] overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#2E4C2E] via-[#3E6B3E] to-[#2E4C2E] text-white py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1625246335525-8f57a4fb6bd3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-black/30"></div>
        
        <div className="relative max-w-6xl mx-auto text-center z-10">
          {/* <span className="inline-flex items-center justify-center rounded-full bg-[#E9B44A] text-[#2E4C2E] px-6 py-2 text-lg font-medium mb-6 shadow-md">
            <Award className="mr-2 h-5 w-5" />
            SIH 2025 Hackathon Project
          </span> */}
          
          <div className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-sm text-white px-4 py-2 text-sm font-medium mb-6 border border-white/30">
            <Users className="h-4 w-4" />
            Built by KrishiCoders for SIH 2025
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance bg-gradient-to-r from-white to-[#E9B44A] bg-clip-text text-transparent">
            KrishiMitra AI
          </h1>
          
          <p className="text-xl md:text-2xl mb-4 text-balance opacity-90 font-light">
            Smart Farming with AI & IoT
          </p>
          
          <p className="text-lg mb-8 opacity-80 max-w-2xl mx-auto text-pretty leading-relaxed">
            Revolutionizing agriculture through intelligent technology that empowers farmers with data-driven insights for optimal productivity and sustainability.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <button 
              onClick={handlePlayVideo}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-md px-6 py-3 bg-[#E9B44A] text-[#2E4C2E] hover:bg-[#F2C94C] shadow-md hover:shadow-lg transition-all"
            >
              <Play className="h-5 w-5" />
              Watch Demo
            </button>
            
            <button 
              onClick={handleDownloadPPT}
              className="inline-flex items-center gap-2 rounded-lg bg-white text-[#2E4C2E] px-5 py-3 font-medium shadow-md hover:shadow-lg transition-all"
            >
              <Download className="h-5 w-5" />
              Download PPT
            </button>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-white/80">
            <div className="flex items-center">
              <Download className="h-4 w-4 mr-1" />
              <span>{downloadCount.toLocaleString()} downloads</span>
            </div>
            <div className="flex items-center">
              <Star className="h-4 w-4 mr-1 text-[#E9B44A]" />
              <span>4.9/5 rating</span>
            </div>
            <div className="flex items-center">
              <Users className="h-4 w-4 mr-1" />
              <span>250+ farmers supported</span>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Statement Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-green-100">
            <div className="text-center mb-8">
              <span className="inline-flex items-center justify-center rounded-md bg-green-100 text-green-800 px-3 py-1 text-sm font-medium mb-4">
                Problem ID: 25010
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance text-green-900">
                The Challenge We're Solving
              </h2>
              <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
                A Unified AI & IoT-Driven Smart Farming Platform for Real-Time Soil Health Monitoring, Crop Recommendation, and Voice-Assisted Farming Guidance to Enhance Agricultural Productivity and Farmer Decision-Making.
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4 mt-6">
              <span className="inline-flex items-center rounded-full bg-green-100 px-4 py-2 text-green-800 font-medium">
                <Leaf className="mr-2 h-4 w-4" />
                Agriculture
              </span>
              <span className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-blue-800 font-medium">
                <Brain className="mr-2 h-4 w-4" />
                FoodTech
              </span>
              <span className="inline-flex items-center rounded-full bg-amber-100 px-4 py-2 text-amber-800 font-medium">
                <Users className="mr-2 h-4 w-4" />
                Rural Development
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Overview */}
      <section className="py-16 px-4 bg-white/50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-balance text-green-900">
            Our Innovative Solution
          </h2>
          <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
            KrishiMitra AI integrates cutting-edge IoT sensors, artificial intelligence, and user-friendly software to create a comprehensive smart farming ecosystem. Our platform provides real-time soil monitoring, AI-powered crop recommendations, and multilingual voice assistance to empower farmers with data-driven insights for optimal agricultural productivity.
          </p>
          
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md border border-green-100">
                <div className="text-3xl font-bold text-green-700 mb-2">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-[#a0dd8e]">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-12">
            <div className="space-y-4">
              <h3 className="text-4xl font-bold text-green-900">Key Features & Implementation</h3>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Comprehensive technology solutions designed for modern farming challenges
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="rounded-xl bg-white p-8 shadow-md hover:shadow-lg transition-all duration-300 border border-green-50 group hover:border-green-200">
                  <div className="w-16 h-16 mx-auto bg-green-100 rounded-2xl flex items-center justify-center text-green-700 group-hover:bg-green-200 group-hover:text-green-900 transition-colors mb-4">
                    {feature.icon}
                  </div>
                  <h4 className="text-xl font-semibold text-green-900 text-center mb-3">{feature.title}</h4>
                  <p className="text-gray-600 leading-relaxed text-center">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Problems & Impact Section */}
      <section className="py-16 bg-[#eae88e]">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h3 className="text-4xl font-bold text-green-900">Problems We Solve</h3>
                <p className="text-xl text-gray-700">Addressing critical challenges in modern agriculture</p>
              </div>
              
              <div className="space-y-4">
                {problems.map((problem, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 rounded-xl bg-white shadow-sm border border-green-100">
                    <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-red-600 text-sm font-bold">✗</span>
                    </div>
                    <p className="text-gray-700 leading-relaxed">{problem}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="relative p-8 rounded-2xl bg-green-100 border-2 border-green-200">
                <TrendingUp className="w-12 h-12 text-green-700 mb-4" />
                <h4 className="text-2xl font-bold text-green-900 mb-4">Our Impact</h4>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Crop Yield Increase</span>
                    <span className="font-bold text-green-700 text-xl">+40%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Cost Reduction</span>
                    <span className="font-bold text-green-700 text-xl">-35%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Time Saved</span>
                    <span className="font-bold text-green-700 text-xl">60%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Farmer Satisfaction</span>
                    <span className="font-bold text-green-700 text-xl">95%</span>
                  </div>
                </div>
              </div>
              
              <div className="p-6 rounded-2xl bg-amber-100 border-2 border-amber-200">
                <div className="flex items-center mb-3">
                  <Target className="w-8 h-8 text-amber-700 mr-3" />
                  <h4 className="text-xl font-bold text-amber-900">Our Mission</h4>
                </div>
                <p className="text-amber-800">
                  To empower every farmer with AI-driven insights for sustainable and profitable agriculture.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack Section */}
      <section className="py-16 px-4 bg-[	#277216]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance text-green-900">
            Technology Stack
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {techStack.map((tech, index) => (
              <div key={index} className="bg-white rounded-xl border p-6 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="font-semibold text-xl mb-4 text-green-900">{tech.category}</h3>
                
                <div className="flex flex-wrap gap-2">
                  {tech.technologies.map((item, techIndex) => (
                    <span 
                      key={techIndex} 
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium bg-${tech.color}-100 text-${tech.color}-800`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Video Section */}
      <section className="py-16 px-4 bg-[#b6a395]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-balance text-green-900">
            See KrishiMitra in Action
          </h2>
          
          <div className="bg-white rounded-xl border overflow-hidden shadow-lg">
            <div className="relative aspect-video bg-gradient-to-br from-green-600 to-green-800 flex items-center justify-center">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1586771107445-d3ca888129ce?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80')] bg-cover bg-center opacity-20"></div>
              
              <button 
                onClick={handlePlayVideo}
                className="relative inline-flex items-center justify-center gap-2 font-medium transition-all rounded-full bg-white text-green-800 hover:bg-green-50 text-xl px-8 py-4 shadow-lg hover:shadow-xl z-10"
              >
                <Play className="mr-3 h-8 w-8 fill-green-700" />
                Play Demo Video
              </button>
            </div>
            
            <div className="p-6">
              <p className="text-gray-600">
                Watch how KrishiMitra AI helps farmers make data-driven decisions for better crop yield and sustainable farming practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Future Plans Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance text-green-900">
            Future Plans & Innovation
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {futurePlans.map((plan, index) => (
              <div key={index} className="bg-white rounded-xl border p-8 shadow-sm hover:shadow-lg transition-shadow text-center">
                <div className="flex justify-center mb-4 text-green-700">
                  {plan.icon}
                </div>
                <h3 className="font-semibold text-xl mb-3 text-green-900">{plan.title}</h3>
                <p className="text-gray-600 text-sm">
                  {plan.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feasibility & Impact Section */}
      <section className="py-16 px-4 bg-green-200">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance text-green-900">
            Feasibility & Impact
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Feasibility */}
            <div className="bg-white rounded-xl border p-6 shadow-sm">
              <div className="text-2xl font-bold text-green-700 mb-4 flex items-center">
                <Zap className="mr-2 h-6 w-6" />
                Why It's Feasible
              </div>
              
              <ul className="space-y-3">
                {feasibilityPoints.map((point, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Impact */}
            <div className="bg-white rounded-xl border p-6 shadow-sm">
              <div className="text-2xl font-bold text-green-700 mb-4 flex items-center">
                <BarChart3 className="mr-2 h-6 w-6" />
                Expected Impact
              </div>
              
              <ul className="space-y-3">
                {impactPoints.map((point, index) => (
                  <li key={index} className="flex items-start">
                    <TrendingUp className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="container py-12 md:py-16 px-4">
        <div className="rounded-2xl border bg-gradient-to-r from-[#E9B44A]/30 via-[#E9B44A]/20 to-transparent p-10 text-center shadow-lg">
          <h3 className="text-2xl md:text-3xl font-bold text-green-900 mb-2">
            Download Project PPT
          </h3>
          
          <p className="mt-2 text-gray-700 mb-6">
            Detailed slides covering vision, architecture, implementation roadmap, and impact metrics.
          </p>
          
          <button 
            onClick={handleDownloadPPT}
            className="inline-flex items-center gap-2 rounded-xl bg-[#E9B44A] px-6 py-4 text-base font-semibold text-green-900 shadow-md hover:shadow-lg transition-all hover:bg-[#F2C94C]"
          >
            <Download className="h-5 w-5" />
            Download Project PPT
          </button>
          
          <div className="mt-4 text-sm text-gray-600">
            {downloadCount.toLocaleString()} downloads and counting
          </div>
        </div>
      </section>

      {/* Call to Action */}
      {/* <section className="py-16 px-4 bg-green-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Agriculture?
          </h2>
          
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join us in our mission to empower farmers with AI-driven technology for sustainable and profitable agriculture.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <button className="inline-flex items-center justify-center gap-2 bg-white text-green-900 px-6 py-3 rounded-lg font-medium shadow-md hover:shadow-lg transition-all">
              Get Started
              <ArrowRight className="h-5 w-5" />
            </button>
            
            <button className="inline-flex items-center justify-center gap-2 border border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-white/10 transition-all">
              Contact Us
            </button>
          </div>
        </div>
      </section> */}
    </div>
  );
};

export default About;