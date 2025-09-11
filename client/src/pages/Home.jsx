import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  // State for the carousel
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  
  // Carousel data
  const carouselItems = [
    {
      title: "Weather & Pest Alerts",
      description: "Get instant notifications about weather changes and potential pest threats to protect your crops.",
      image: "/a1.jpg"
    },
    {
      title: "Crop Health Monitoring",
      description: "Real-time monitoring of crop growth and health parameters to ensure optimal conditions.",
      image: "/a2.jpg"
    },
    {
      title: "Smart Irrigation System",
      description: "Automated watering based on soil moisture levels and weather forecasts.",
      image: "/a3.jpg"
    },
    {
      title: "Weather & Pest Alerts",
      description: "Get instant notifications about weather changes and potential pest threats to protect your crops.",
      image: "/a4.jpg"
    }
  ];

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isTransitioning) {
        handleNext();
      }
    }, 5000);
    
    return () => clearInterval(interval);
  }, [isTransitioning]);

  const handleNext = () => {
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev + 1) % carouselItems.length);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  const handlePrev = () => {
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev - 1 + carouselItems.length) % carouselItems.length);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  const goToSlide = (index) => {
    if (index !== currentSlide && !isTransitioning) {
      setIsTransitioning(true);
      setCurrentSlide(index);
      setTimeout(() => setIsTransitioning(false), 500);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#7E8C54] via-[#9FAF63] to-[#C9D4A7] overflow-hidden">
      {/* Hero Section */}
      <div className="container mx-auto px-6 py-16 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 flex flex-col md:ml-20">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#626F47] animate-fade-in">
            AI + IoT Powered <br />
            <span className="text-[#2D3319] bg-gradient-to-r from-[#2D3319] to-[#4a5c2a] bg-clip-text">
              Smart Farming
            </span>
          </h1>
          <p className="mt-6 text-lg text-gray-800 max-w-md leading-relaxed">
            Helping farmers improve yield, reduce costs, and make smarter decisions through cutting-edge technology and data-driven insights.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <button  className="bg-[#F0BB78] hover:bg-[#815213] transform hover:scale-105 text-white px-8 py-3 rounded-2xl font-medium transition-all duration-300 shadow-lg hover:shadow-xl">
              <a href="/model">
              Try Demo
              </a>
            </button>
            <button className="border-2 border-green-600 rounded-2xl text-green-600 bg-green-50 px-6 py-3 font-medium transition-all duration-300 hover:bg-green-600 hover:text-white">
               <a href="/about">
              Learn More
              </a>
            </button>
          </div>
          <div className="py-12 w-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-xl p-3 shadow-lg bg-white/70 backdrop-blur-sm text-center transform transition-all duration-300 hover:scale-105">
                <div className="text-2xl font-bold text-green-700 mb-2">50+</div>
                <div className="text-[#2D3319] font-medium">Farms Connected</div>
              </div>
              <div className="rounded-xl p-3 shadow-lg bg-white/70 backdrop-blur-sm text-center transform transition-all duration-300 hover:scale-105">
                <div className="text-2xl font-bold text-green-700 mb-2">30%</div>
                <div className="text-[#2D3319] font-medium">Yield Increase</div>
              </div>
              <div className="rounded-xl p-3 shadow-lg bg-white/70 backdrop-blur-sm text-center transform transition-all duration-300 hover:scale-105">
                <div className="text-2xl font-bold text-green-700 mb-2">24/7</div>
                <div className="text-[#2D3319] font-medium">Monitoring</div>
              </div>
            </div>
          </div>
        </div>
        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
          <div className="relative">
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-[#F0BB78]/30 rounded-full blur-xl"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#7E8C54]/30 rounded-full blur-xl"></div>
            <div className="relative z-10">
              <img
                src="/front.png"
                alt="Smart farming technology"
                className="rounded-3xl w-full max-h-[500px] min-w-lg shadow-2xl transform transition-all duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Smart Farming Solutions Carousel */}
      <section className="py-20 bg-[#F5ECD5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#626F47] mb-4">Smart Farming Solutions</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Discover how our AI-powered platform transforms traditional farming into smart, data-driven agriculture.</p>
          </div>
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="grid md:grid-cols-2 gap-8 p-8">
                <div className="order-2 md:order-1 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold text-[#626F47] mb-4">{carouselItems[currentSlide].title}</h3>
                  <p className="text-gray-600 text-lg leading-relaxed">{carouselItems[currentSlide].description}</p>
                </div>
                <div className="order-1 md:order-2">
                  <img 
                    alt={carouselItems[currentSlide].title} 
                    className={`w-full h-64 md:h-80 object-cover rounded-xl transition-opacity duration-500 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}
                    src={carouselItems[currentSlide].image} 
                  />
                </div>
              </div>
            </div>
            <button 
              onClick={handlePrev}
              className="absolute -left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white border border-[#626F47] text-[#626F47] rounded-full p-2 shadow-sm hover:shadow-md transition-all duration-300"
              aria-label="Previous slide"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6"></path>
              </svg>
            </button>
            <button 
              onClick={handleNext}
              className="absolute -right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white border border-[#626F47] text-[#626F47] rounded-full p-2 shadow-sm hover:shadow-md transition-all duration-300"
              aria-label="Next slide"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6"></path>
              </svg>
            </button>
            <div className="flex justify-center mt-6 space-x-2">
              {carouselItems.map((_, index) => (
                <button 
                  key={index} 
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-[#626F47] scale-125' : 'bg-gray-300 hover:bg-gray-400'}`}
                  aria-label={`Go to slide ${index + 1}`}
                ></button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Preview */}
      <div className="bg-white py-16 relative">
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#7E8C54] via-[#9FAF63] to-[#C9D4A7]"></div>
        <div className="container mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-[#2D3319] mb-4">How Our Technology Helps Farmers</h2>
            <p className="text-lg text-center text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Our comprehensive suite of tools empowers farmers with cutting-edge technology to maximize productivity and minimize risks.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="bg-[#F4EDD7] p-6 w-full sm:w-80 h-80 rounded-2xl shadow-md border border-[#F4EDD7] transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-4 mx-auto shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#EFC37B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-center text-green-800 mb-3">Data Analytics</h3>
              <p className="text-gray-600 text-center leading-relaxed">Advanced algorithms analyze crop health, soil conditions, and weather patterns to optimize farming decisions.</p>
            </div>

            <div className="bg-[#F4EDD7] p-6 w-full sm:w-80 h-80 rounded-2xl shadow-md border border-[#F4EDD7] transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-4 mx-auto shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-green-800 text-center mb-3">Automated Irrigation</h3>
              <p className="text-gray-600 text-center leading-relaxed">Smart sensors detect soil moisture levels and automatically adjust irrigation to conserve water and improve yield.</p>
            </div>

            <div className="bg-[#F4EDD7] p-6 w-full sm:w-80 h-80 rounded-2xl shadow-md border border-[#F4EDD7] transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-4 mx-auto shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </div>
              <h3 className="text-xl text-center font-semibold text-green-800 mb-3">Pest Detection</h3>
              <p className="text-gray-600 text-center leading-relaxed">AI-powered image recognition identifies pests and diseases early, allowing for targeted treatment before they spread.</p>
            </div>

            <div className="bg-[#F4EDD7] p-6 w-full sm:w-80 h-80 rounded-2xl shadow-md border border-[#F4EDD7] transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-4 mx-auto shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl text-center font-semibold text-green-800 mb-3">Crop Monitoring</h3>
              <p className="text-gray-600 text-center leading-relaxed">Real-time monitoring of crop growth and health parameters to ensure optimal conditions throughout the season.</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#F4EDD7] to-[#e6dcbc] mt-12 p-8 rounded-2xl shadow-lg border border-[#EFC37B] transform transition-all duration-300 hover:shadow-xl">
            <h3 className="text-2xl font-bold text-center text-green-800 mb-4">Ready to Transform Your Farm?</h3>
            <p className="text-gray-700 text-center max-w-2xl mx-auto mb-6 leading-relaxed">
              Join thousands of farmers who have already revolutionized their agricultural practices with our smart farming solutions.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button className="bg-[#F0BB78] hover:bg-[#815213] transform hover:scale-105 text-white px-8 py-3 rounded-2xl font-medium transition-all duration-300 shadow-lg hover:shadow-xl">
                Start Your Free Trial
              </button>
              <button className="border-2 border-green-600 rounded-2xl text-green-600 bg-green-50 px-6 py-3 font-medium transition-all duration-300 hover:bg-green-600 hover:text-white">
                Schedule Demo
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* About Section */}
      <section id="about" className="py-20 bg-[#F5ECD5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#626F47] mb-8">About Our Mission</h2>
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">The Smart Farmer Advisory System is our contribution to revolutionizing agriculture through technology. Developed for the Smart India Hackathon, this platform addresses the critical challenges faced by farmers today.</p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">By combining IoT sensors, artificial intelligence, and real-time data analytics, we empower farmers with actionable insights that lead to increased productivity, reduced costs, and sustainable farming practices.</p>
            <p className="text-lg text-gray-700 leading-relaxed">Our goal is to bridge the gap between traditional farming wisdom and modern technology, creating a future where every farmer has access to smart, data-driven agricultural solutions.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;