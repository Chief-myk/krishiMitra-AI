import React, { useState } from 'react';
import { 
  Upload, 
  Camera, 
  MapPin, 
  Sprout, 
  Send, 
  CheckCircle, 
  Share2, 
  ArrowLeft, 
  Plus,
  X,
  AlertCircle,
  Heart,
  Users
} from 'lucide-react';

function Help() {
  const [currentStep, setCurrentStep] = useState('form'); // 'form' or 'thankyou'
  const [uploadedImages, setUploadedImages] = useState([]);
  const [dragActive, setDragActive] = useState(false);
  const [formData, setFormData] = useState({
    disease: '',
    location: '',
    cropType: '',
    notes: ''
  });

  const diseaseOptions = [
    'पत्ती का धब्बा (Leaf Spot)',
    'जड़ सड़न (Root Rot)',
    'पाउडरी मिल्ड्यू (Powdery Mildew)',
    'फल सड़न (Fruit Rot)',
    'तना छेदक (Stem Borer)',
    'एफिड्स (Aphids)',
    'व्हाइटफ्लाई (Whitefly)',
    'अन्य (Other)'
  ];

  const cropTypes = [
    'गेहूं (Wheat)',
    'धान (Rice)',
    'मक्का (Corn)',
    'आलू (Potato)',
    'टमाटर (Tomato)',
    'प्याज (Onion)',
    'कपास (Cotton)',
    'अन्य (Other)'
  ];

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files) {
      handleFiles(Array.from(e.target.files));
    }
  };

  const handleFiles = (files) => {
    const imageFiles = files.filter(file => file.type.startsWith('image/'));
    const remainingSlots = 4 - uploadedImages.length;
    const filesToAdd = imageFiles.slice(0, remainingSlots);
    setUploadedImages(prev => [...prev, ...filesToAdd]);
  };

  const removeImage = (index) => {
    setUploadedImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    e.preventDefault();
    if (uploadedImages.length > 0 && formData.disease) {
      setCurrentStep('thankyou');
    }
  };

  const resetForm = () => {
    setUploadedImages([]);
    setFormData({ disease: '', location: '', cropType: '', notes: '' });
    setCurrentStep('form');
  };

  if (currentStep === 'thankyou') {
    return (
      <div className="min-h-screen" style={{ backgroundColor: '#F5ECD5' }}>
        <div className="max-w-2xl mx-auto px-4 py-8">
          {/* Thank You Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <div className="w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-6" 
                 style={{ backgroundColor: '#A4B465' }}>
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            
            <h1 className="text-3xl font-bold mb-4" style={{ color: '#626F47' }}>
              Thank You! 🙏
            </h1>
            
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              You just helped make AI better for farmers like you.
Your contribution will make our disease detection system even more accurate.
            </p>

            <div className="flex items-center justify-center space-x-2 mb-8 p-4 rounded-lg" 
                 style={{ backgroundColor: '#F5ECD5' }}>
              <Heart className="w-5 h-5 text-red-500" />
              <span className="text-gray-700">Thousands of farmers will benefit from your data.</span>
            </div>

            <div className="space-y-4">
              <button 
                onClick={() => {/* Share functionality */}}
                className="w-full flex items-center justify-center space-x-2 px-6 py-4 rounded-xl shadow-md text-white font-semibold transition-transform hover:scale-105"
                style={{ backgroundColor: '#F0BB78' }}
              >
                <Share2 className="w-5 h-5" />
                <span>Share with your friends</span>
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button 
                  onClick={resetForm}
                  className="flex items-center justify-center space-x-2 px-6 py-3 border-2 rounded-xl font-semibold transition-colors hover:bg-gray-50"
                  style={{ borderColor: '#A4B465', color: '#626F47' }}
                >
                  <Plus className="w-5 h-5" />
                  <span>Add More Data</span>
                </button>

                <button 
                  onClick={() => {/* Navigate to dashboard */}}
                  className="flex items-center justify-center space-x-2 px-6 py-3 rounded-xl text-white font-semibold transition-transform hover:scale-105"
                  style={{ backgroundColor: '#626F47' }}
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span>Go to Home</span>
                </button>
              </div>
            </div>
          </div>

          {/* Impact Stats */}
          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4 text-center shadow-md">
              <div className="text-2xl font-bold" style={{ color: '#626F47' }}>1,247</div>
              <div className="text-sm text-gray-600">Your Contribution</div>
            </div>
            <div className="bg-white rounded-xl p-4 text-center shadow-md">
              <div className="text-2xl font-bold" style={{ color: '#626F47' }}>89%</div>
              <div className="text-sm text-gray-600">AI Accuracy</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F5ECD5' }}>
      {/* Header */}
      <div className="px-4 py-6" style={{ backgroundColor: '#626F47' }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-4 mb-4">
            <div className="w-16 h-16 rounded-full flex items-center justify-center" 
                 style={{ backgroundColor: '#A4B465' }}>
              <Users className="w-8 h-8 text-white" />
            </div>
            <div className="text-left">
              <h1 className="text-2xl font-bold text-white">Help improve KrishiMitra AI</h1>
              <p className="text-green-100">Your crop disease data will make the AI even smarter</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="text-center mb-8">
            <div className="w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-4" 
                 style={{ backgroundColor: '#A4B465' }}>
              <Sprout className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-4" style={{ color: '#626F47' }}>
              Your contribution, a better AI
            </h2>
            <p className="text-gray-700 leading-relaxed max-w-2xl mx-auto">
              Share pictures of your crop diseases and help make our AI even more accurate.
Your data will help thousands of farmers.
            </p>
          </div>

          {/* Privacy Note */}
          <div className="flex items-center justify-center space-x-2 p-4 rounded-lg mb-8" 
               style={{ backgroundColor: '#F5ECD5' }}>
            <AlertCircle className="w-5 h-5" style={{ color: '#626F47' }} />
            <span className="text-sm text-gray-700">
             Your data will only be used for AI improvement and research.
            </span>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Image Upload Section */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-bold mb-4 flex items-center space-x-2" style={{ color: '#626F47' }}>
              <Camera className="w-6 h-6" />
              <span>Upload crop images</span>
            </h3>
            
            {/* Progress Indicator */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-600">
                  {uploadedImages.length}  out of 4 images uploaded
                </span>
                <span className="text-sm font-semibold" style={{ color: '#626F47' }}>
                  {Math.round((uploadedImages.length / 4) * 100)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="h-2 rounded-full transition-all duration-300"
                  style={{ 
                    width: `${(uploadedImages.length / 4) * 100}%`, 
                    backgroundColor: '#A4B465'
                  }}
                ></div>
              </div>
            </div>

            {/* Upload Area */}
            {uploadedImages.length < 4 && (
              <div
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
                  dragActive ? 'border-green-400 bg-green-50' : 'border-gray-300'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-600 mb-4">
                 Drag images here or click the upload button
                </p>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileInput}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="inline-flex items-center space-x-2 px-6 py-3 rounded-lg cursor-pointer text-white font-semibold transition-transform hover:scale-105"
                  style={{ backgroundColor: '#A4B465' }}
                >
                  <Camera className="w-5 h-5" />
                  <span>Choose Pictures</span>
                </label>
              </div>
            )}

            {/* Image Preview Grid */}
            {uploadedImages.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                {uploadedImages.map((file, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={URL.createObjectURL(file)}
                      alt={`Upload ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg shadow-md"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Disease Input */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-bold mb-4 flex items-center space-x-2" style={{ color: '#626F47' }}>
              <AlertCircle className="w-6 h-6" />
              <span>Disease/Pest Information</span>
            </h3>
            
            <select
              value={formData.disease}
              onChange={(e) => setFormData(prev => ({ ...prev, disease: e.target.value }))}
              className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:border-transparent text-lg"
              style={{ focusRingColor: '#A4B465' }}
              required
            >
              <option value="">Select Disease/Pest Name</option>
              {diseaseOptions.map((disease, index) => (
                <option key={index} value={disease}>{disease}</option>
              ))}
            </select>
          </div>

          {/* Optional Fields */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-bold mb-4" style={{ color: '#626F47' }}>
              Additional Information (Optional)
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="w-4 h-4 inline mr-1" />
                  Place
                </label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                  placeholder="जैसे: दिल्ली, भारत"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Sprout className="w-4 h-4 inline mr-1" />
                  Type Of Crop
                </label>
                <select
                  value={formData.cropType}
                  onChange={(e) => setFormData(prev => ({ ...prev, cropType: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent"
                >
                  <option value="">फसल चुनें</option>
                  {cropTypes.map((crop, index) => (
                    <option key={index} value={crop}>{crop}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
               Additional Comment
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                placeholder="रोग के बारे में कोई अतिरिक्त जानकारी..."
                rows={3}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent resize-none"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={uploadedImages.length === 0 || !formData.disease}
            className="w-full flex items-center justify-center space-x-3 px-8 py-6 rounded-2xl shadow-lg text-white font-bold text-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105"
            style={{ backgroundColor: '#626F47' }}
          >
            <Send className="w-6 h-6" />
            <span>Submit Data</span>
          </button>
        </form>
      </div>
    </div>
  );
}

export default Help;