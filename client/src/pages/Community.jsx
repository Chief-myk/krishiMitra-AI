// community.jsx
import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  MessageSquare, 
  ThumbsUp, 
  ThumbsDown, 
  Share, 
  Bookmark, 
  Send, 
  Filter, 
  Award, 
  TrendingUp, 
  Users, 
  Globe,
  ChevronDown,
  ImageIcon,
  Video,
  X,
  Menu
} from 'lucide-react';

const Community = () => {
  // State management
  const [activeCategory, setActiveCategory] = useState('All');
  const [language, setLanguage] = useState('English');
  const [newPost, setNewPost] = useState({
    content: '',
    category: '',
    media: null,
    mediaPreview: null
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [interactions, setInteractions] = useState({
    likes: {},
    comments: {},
    saved: {}
  });

  // Sample data
  const categories = ['All', 'Soil Health', 'Crop Diseases', 'Weather Issues', 'Market Prices', 'Tips & Tricks', 'Government Schemes'];
  const languages = ['English', 'Hindi', 'Marathi', 'Telugu', 'Tamil'];
  
  const posts = [
    {
      id: 1,
      farmer: {
        name: 'Rajesh Kumar',
        location: 'Punjab',
        profilePic: '/m1.jpg',
        farmSize: '5 acres',
        points: 245
      },
      content: 'My wheat crop has yellow spots on leaves. What could be the cause and how to treat it?',
      category: 'Crop Diseases',
      timestamp: '2 hours ago',
      upvotes: 15,
      downvotes: 2,
      comments: 8,
      media: '/farm.jpg'
    },
    {
      id: 2,
      farmer: {
        name: 'Suresh Patel',
        location: 'Gujarat',
        profilePic: '/m2.jpg',
        farmSize: '8 acres',
        points: 189
      },
      content: 'Best practices for water conservation in arid regions? Looking for sustainable methods.',
      category: 'Water',
      timestamp: '5 hours ago',
      upvotes: 22,
      downvotes: 1,
      comments: 12,
      media: null
    }
  ];

  const topContributors = [
    { name: 'Vijay Singh', points: 345, role: 'Expert Farmer' },
    { name: 'Anita Desai', points: 289, role: 'Agri Scientist' },
    { name: 'Ramesh Patel', points: 267, role: 'Organic Farmer' }
  ];

  const governmentSchemes = [
    { title: 'PM-KISAN Scheme', deadline: '31 Dec 2023', link: '#' },
    { title: 'Soil Health Card Scheme', deadline: 'Ongoing', link: '#' },
    { title: 'National Mission on Sustainable Agriculture', deadline: '15 Jan 2024', link: '#' }
  ];

  // Added experts data that was missing
  const experts = [
    { 
      id: 1, 
      name: 'Dr. Agricultural Expert', 
      specialization: 'Crop Diseases', 
      img: '/m3.jpg',
      desc: 'Specialized in plant pathology with 15 years of experience.'
    },
    { 
      id: 2, 
      name: 'Prof. Soil Scientist', 
      specialization: 'Soil Health', 
      img: '/m4.jpg',
      desc: 'PhD in Soil Science with expertise in sustainable farming practices.'
    }
  ];

  // Handlers
  const handlePostChange = (e) => {
    setNewPost({...newPost, [e.target.name]: e.target.value});
  };

  const handleMediaUpload = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewPost({
          ...newPost, 
          media: file,
          mediaPreview: reader.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeMedia = () => {
    setNewPost({
      ...newPost,
      media: null,
      mediaPreview: null
    });
  };

  const handleSubmitPost = (e) => {
    e.preventDefault();
    if (!newPost.content.trim()) {
      alert('Please enter some content for your post');
      return;
    }
    
    // Post submission logic would go here
    console.log('Submitting post:', newPost);
    setNewPost({ content: '', category: '', media: null, mediaPreview: null });
  };

  const handleInteraction = (postId, type) => {
    setInteractions(prev => ({
      ...prev,
      [type]: {
        ...prev[type],
        [postId]: !prev[type][postId]
      }
    }));
  };

  return (
    <div className="min-h-screen bg-[#F5ECD5]">
      {/* Hero Section */}
      <section className="bg-[#626F47] text-white py-8 px-4 md:px-8 flex flex-col items-center text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">KrishiMitra Community</h1>
        <p className="text-lg md:text-xl max-w-2xl">
          Share your challenges, learn from others, and grow together.
        </p>
      </section>

      {/* Mobile Menu Button */}
      <div className="lg:hidden fixed top-4 right-4 z-50">
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-md bg-[#626F47] text-white"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col lg:flex-row">
        {/* Mobile Sidebar Overlay */}
        {mobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          ></div>
        )}

        {/* Left Sidebar */}
        <aside className={`w-full lg:w-64 flex-shrink-0 mb-6 lg:mb-0 lg:mr-6 ${mobileMenuOpen ? 'fixed left-0 top-0 h-full z-50 bg-white p-4 overflow-y-auto shadow-xl' : 'hidden lg:block'}`}>
          {/* Close button for mobile */}
          {mobileMenuOpen && (
            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-full bg-gray-100 lg:hidden"
            >
              <X size={20} />
            </button>
          )}

          {/* Categories */}
          <div className="mb-8 bg-white p-6 rounded-3xl text-black">
            <h3 className="text-[#626F47] font-semibold border-b-2 border-[#A4B465] pb-2">
              Categories
            </h3>
            <ul className="mt-3 space-y-1">
              {categories.map(category => (
                <li 
                  key={category} 
                  className={`px-3 py-2 rounded cursor-pointer transition-colors ${activeCategory === category ? 'bg-[#A4B465] text-white' : 'text-[#626F47] hover:bg-[#A4B465] hover:bg-opacity-20'}`}
                  onClick={() => {
                    setActiveCategory(category);
                    setMobileMenuOpen(false);
                  }}
                >
                  {category}
                </li>
              ))}
            </ul>
          </div>

          {/* Leaderboard */}
          <div className="mb-8 bg-white p-6 rounded-4xl">
            <h3 className="text-[#626F47] font-semibold border-b-2 border-[#A4B465] pb-2 flex items-center">
              <Award size={18} className="mr-2" />
              Top Contributors
            </h3>
            <ol className="mt-3 pl-5 space-y-3">
              {topContributors.map((contributor, index) => (
                <li key={index} className="mb-2">
                  <div className="font-semibold">{contributor.name}</div>
                  <div className="text-sm text-gray-600">{contributor.role}</div>
                  <div className="text-sm text-[#A4B465] flex items-center">
                    <TrendingUp size={14} className="mr-1" />
                    {contributor.points} points
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1">
          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 mb-6">
            <div className="relative flex-1">
              <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#626F47]" />
              <input 
                type="text" 
                placeholder="Search by crop, location, or problem..." 
                className="w-full pl-10 pr-4 py-3 border border-[#A4B465] rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#A4B465]"
              />
            </div>
            
            <div className="flex gap-3">
              <div className="relative">
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="pl-3 pr-8 py-3 border border-[#A4B465] rounded-md bg-white text-[#626F47] appearance-none focus:outline-none focus:ring-2 focus:ring-[#A4B465]"
                >
                  {languages.map(lang => (
                    <option key={lang} value={lang}>{lang}</option>
                  ))}
                </select>
                <Globe size={18} className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none text-[#626F47]" />
              </div>
              
              <button className="px-4 py-3 border border-[#A4B465] rounded-md bg-white text-[#626F47] flex items-center hover:bg-gray-50 transition-colors">
                <Filter size={18} className="mr-2" />
                Filters
              </button>
              
              <div className="relative">
                <button className="p-3 rounded-md bg-white border border-[#A4B465] text-[#626F47] hover:bg-gray-50 transition-colors">
                  <Bell size={24} />
                </button>
                <span className="absolute -top-1 -right-1 bg-[#F0BB78] text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                  3
                </span>
              </div>
            </div>
          </div>

          {/* Post Creation Box */}
          <div className="bg-white p-4 rounded-lg shadow-sm mb-6">
            <form onSubmit={handleSubmitPost}>
              <textarea 
                name="content"
                value={newPost.content}
                onChange={handlePostChange}
                placeholder="What farming challenge are you facing today?"
                className="w-full min-h-[100px] p-3 border border-[#A4B465] rounded-md mb-4 resize-vertical focus:outline-none focus:ring-2 focus:ring-[#A4B465]"
                required
              />
              
              {/* Media Preview */}
              {newPost.mediaPreview && (
                <div className="relative mb-4 inline-block">
                  <img 
                    src={newPost.mediaPreview} 
                    alt="Media preview" 
                    className="max-h-40 rounded-md"
                  />
                  <button 
                    type="button"
                    onClick={removeMedia}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1"
                  >
                    <X size={16} />
                  </button>
                </div>
              )}
              
              <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3">
                <div className="flex flex-wrap gap-2">
                  <select 
                    name="category"
                    value={newPost.category}
                    onChange={handlePostChange}
                    className="px-3 py-2 border border-[#A4B465] rounded-md bg-white text-[#626F47] focus:outline-none focus:ring-2 focus:ring-[#A4B465]"
                  >
                    <option value="">Select Category</option>
                    {categories.filter(cat => cat !== 'All').map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                  
                  <label className="px-3 py-2 border border-[#A4B465] rounded-md bg-white text-[#626F47] flex items-center hover:bg-gray-50 transition-colors cursor-pointer">
                    <ImageIcon size={18} className="mr-1" />
                    Image
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={(e) => handleMediaUpload(e, 'image')}
                    />
                  </label>
                  
                  <label className="px-3 py-2 border border-[#A4B465] rounded-md bg-white text-[#626F47] flex items-center hover:bg-gray-50 transition-colors cursor-pointer">
                    <Video size={18} className="mr-1" />
                    Video
                    <input 
                      type="file" 
                      accept="video/*" 
                      className="hidden" 
                      onChange={(e) => handleMediaUpload(e, 'video')}
                    />
                  </label>
                </div>
                
                <button 
                  type="submit"
                  disabled={!newPost.content.trim()}
                  className={`px-4 py-2 rounded-md font-semibold text-white ${newPost.content.trim() ? 'bg-[#626F47] hover:bg-[#535e3d]' : 'bg-gray-400 cursor-not-allowed'} transition-colors`}
                >
                  Post Question
                </button>
              </div>
            </form>
          </div>

          {/* Posts Feed */}
          <div className="space-y-6">
            {posts.map(post => (
              <div key={post.id} className="bg-white p-4 rounded-lg shadow-sm">
                {/* Post Header */}
                <div className="flex items-center mb-4">
                  <img 
                    src={post.farmer.profilePic} 
                    alt={post.farmer.name}
                    className="w-10 h-10 rounded-full mr-3" 
                  />
                  <div>
                    <div className="font-semibold">{post.farmer.name}</div>
                    <div className="text-sm text-[#626F47]">
                      {post.farmer.location} • {post.timestamp}
                    </div>
                  </div>
                </div>
                
                {/* Post Content */}
                <div className="mb-4">
                  <span className="inline-block bg-[#F0BB78] text-white px-2 py-1 rounded-full text-xs mr-2">
                    {post.category}
                  </span>
                  <p className="mt-2">{post.content}</p>
                </div>
                
                {/* Post Media */}
                {post.media && (
                  <div className="mb-4">
                    <img 
                      src={post.media} 
                      alt="Post media" 
                      className="max-w-full rounded-md" 
                    />
                  </div>
                )}
                
                {/* Post Actions */}
                <div className="flex justify-between pt-4 border-t border-[#F5ECD5]">
                  <div className="flex items-center gap-4">
                    <button 
                      className={`flex items-center ${interactions.likes[post.id] ? 'text-[#A4B465]' : 'text-[#626F47]'} hover:text-[#535e3d]`}
                      onClick={() => handleInteraction(post.id, 'likes')}
                    >
                      <ThumbsUp size={18} className="mr-1" />
                      {post.upvotes + (interactions.likes[post.id] ? 1 : 0)}
                    </button>
                    <button 
                      className={`flex items-center ${interactions.dislikes?.[post.id] ? 'text-[#F0BB78]' : 'text-[#626F47]'} hover:text-[#535e3d]`}
                      onClick={() => handleInteraction(post.id, 'dislikes')}
                    >
                      <ThumbsDown size={18} className="mr-1" />
                      {post.downvotes + (interactions.dislikes?.[post.id] ? 1 : 0)}
                    </button>
                    <button className="flex items-center text-[#626F47] hover:text-[#535e3d]">
                      <MessageSquare size={18} className="mr-1" />
                      {post.comments} Comments
                    </button>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <button className="flex items-center text-[#626F47] hover:text-[#535e3d]">
                      <Share size={18} className="mr-1" />
                      Share
                    </button>
                    <button 
                      className={`flex items-center ${interactions.saved[post.id] ? 'text-[#F0BB78]' : 'text-[#626F47]'} hover:text-[#535e3d]`}
                      onClick={() => handleInteraction(post.id, 'saved')}
                    >
                      <Bookmark size={18} className="mr-1" />
                      Save
                    </button>
                  </div>
                </div>
                
                {/* Comment Section */}
                <div className="mt-4">
                  <div className="flex mb-4">
                    <input 
                      type="text" 
                      placeholder="Write a comment..." 
                      className="flex-1 px-3 py-2 border border-[#A4B465] rounded-l-md focus:outline-none focus:ring-1 focus:ring-[#A4B465]" 
                    />
                    <button className="px-3 py-2 bg-[#626F47] text-white rounded-r-md hover:bg-[#535e3d] transition-colors">
                      <Send size={16} />
                    </button>
                  </div>
                  
                  {/* Sample Comment */}
                  <div className="p-3 bg-[#F5ECD5] rounded-md mb-2">
                    <div className="font-semibold mb-1">Dr. Agricultural Expert</div>
                    <p className="text-sm m-0">
                      This looks like a case of wheat rust. I recommend applying fungicide X and ensuring proper spacing between plants for air circulation.
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>

        {/* Right Sidebar */}
        <aside className="hidden xl:block w-80 ml-8 flex-shrink-0">
          {/* Government Schemes */}
          <div className='bg-white p-6 rounded-4xl mb-6'>
            <h3 className="text-[#626F47] font-semibold border-b-2 border-[#A4B465] pb-2">
             Govt Scheme Updates
            </h3>
            <ul className="mt-3 space-y-3">
              {governmentSchemes.map((scheme, index) => (
                <li key={index} className="p-3 border border-[#A4B465] rounded-lg">
                  <div className="font-semibold text-sm">
                    {scheme.title}
                  </div>
                  <div className="text-xs text-[#626F47] mt-1">
                    Deadline: {scheme.deadline}
                  </div>
                  <a href={scheme.link} className="text-xs text-[#F0BB78] underline mt-1 block">
                    Learn more
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Expert Corner */}
          <div className='bg-white p-6 rounded-4xl'>
            <h3 className="text-[#626F47] font-semibold border-b-2 border-[#A4B465] pb-2">
             Connect With Experts
            </h3>
            <ul className="mt-3 space-y-3">
              {experts.map((expert) => (
                <li key={expert.id} className="p-3 border border-[#A4B465] rounded-lg flex items-start">
                  <img src={expert.img} alt={expert.name} className="w-12 h-12 rounded-full mr-3" />
                  <div>
                    <div className="font-semibold text-sm">
                      {expert.name}
                    </div>
                    <div className="text-xs text-[#626F47] mt-1">
                      {expert.specialization}
                    </div>
                    <div className="text-xs text-gray-600 mt-1">
                      {expert.desc}
                    </div>
                    <button className="mt-2 px-3 py-1 bg-[#626F47] text-white text-xs rounded-md hover:bg-[#535e3d]">
                      Connect
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>    
    </div>
  );
};

export default Community;