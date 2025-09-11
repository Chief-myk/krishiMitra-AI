// chatbot.jsx
import React, { useState, useRef, useEffect } from 'react';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';

const Chatbot = () => {
  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition();

  const [userInput, setUserInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      content: '👋 Hello! I\'m your agriculture expert assistant. Ask me about farming, crops, or agricultural practices!',
      timestamp: new Date()
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const messagesContainerRef = useRef(null);

  // Update user input with speech transcript
  useEffect(() => {
    setUserInput(transcript);
  }, [transcript]);

  // Scroll to bottom of messages within the chat container only
  const scrollToBottom = () => {
    if (messagesContainerRef.current && messagesEndRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      sendMessage();
    }
  };

  const formatText = (text) => {
    if (!text) return '';
    
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`(.*?)`/g, '<code>$1</code>')
      .replace(/\n/g, '<br />');
  };

  const sendMessage = async () => {
    if (!userInput.trim()) {
      setError('⚠️ Please enter a message.');
      return;
    }

    setError(null);
    setIsLoading(true);
    
    const newUserMessage = {
      role: 'user',
      content: userInput,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, newUserMessage]);
    const currentInput = userInput;
    setUserInput('');
    resetTranscript(); // Clear speech transcript after sending

    try {
      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": "Bearer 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",
          "HTTP-Referer": "https://www.webstylepress.com/",
          "X-Title": "WebStylePress",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          "model": "deepseek/deepseek-chat-v3.1:free",
          "messages": [
            {
              "role": "user",
              "content": currentInput
            }
          ],
          "max_tokens": 200,
          "temperature": 0.7
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const aiResponse = data.choices?.[0]?.message?.content || "Sorry, I couldn't generate a response.";
      
      // Add AI response to chat
      const newBotMessage = {
        role: 'bot',
        content: aiResponse,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, newBotMessage]);

    } catch (error) {
      console.error('Error:', error);
      setError(`Error: ${error.message}. Please check your internet connection and API key.`);
    } finally {
      setIsLoading(false);
    }
  };

  // Fixed textToSpeech function with Hindi support
  const textToSpeech = (content) => {
    if ('speechSynthesis' in window) {
      // Stop any ongoing speech
      window.speechSynthesis.cancel();
      
      const speech = new SpeechSynthesisUtterance(content);
      
      // Detect if text contains Hindi characters
      const hasHindi = /[\u0900-\u097F]/.test(content);
      
      if (hasHindi) {
        // Set to Hindi if Hindi text is detected
        speech.lang = 'hi-IN';
        
        // Try to find a Hindi voice
        const voices = window.speechSynthesis.getVoices();
        const hindiVoice = voices.find(voice => 
          voice.lang === 'hi-IN' || voice.lang.startsWith('hi-')
        );
        
        if (hindiVoice) {
          speech.voice = hindiVoice;
        }
      } else {
        // Default to English
        speech.lang = 'en-US';
      }
      
      window.speechSynthesis.speak(speech);
    } else {
      console.error('Speech Synthesis not supported in this browser');
    }
  };

  // Speak the latest bot message
  useEffect(() => {
    if (messages.length > 0) {
      const lastMessage = messages[messages.length - 1];
      if (lastMessage.role === 'bot') {
        textToSpeech(lastMessage.content);
      }
    }
  }, [messages]);

  const formatTimestamp = (date) => {
    return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (!browserSupportsSpeechRecognition) {
    return (
      <div className="chatbot-container bg-white w-full max-w-full mx-auto p-4 rounded-xl">
        <div className="error-message p-3 bg-red-100 text-red-700 rounded-lg">
          Browser doesn't support speech recognition.
        </div>
      </div>
    );
  }

  return (
    <div className="chatbot-container bg-white w-full max-w-full mx-auto p-4 rounded-xl">
      <h1 className="text-xl font-bold text-center text-gray-800 mb-4">🤖 Agriculture Assistant</h1>
      
      <div 
        ref={messagesContainerRef}
        className="chat-messages h-64 overflow-y-auto mb-4 p-3 bg-gray-50 rounded-lg"
      >
        {messages.map((message, index) => (
          <div 
            key={index} 
            className={`message ${message.role === 'user' ? 'user-message' : 'bot-message'} mb-3 p-3 rounded-lg`}
          >
            <div 
              className="message-content"
              dangerouslySetInnerHTML={{
                __html: message.role === 'user' 
                  ? `<strong>You:</strong> ${message.content}` 
                  : `<strong>🤖 AI:</strong> ${formatText(message.content)}`
              }} 
            />
            <div className="timestamp text-xs text-gray-500 mt-1 text-right">
              {formatTimestamp(message.timestamp)}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="loading mb-3 p-3 text-gray-600 italic">
            🤔 AI is thinking...
          </div>
        )}
        {error && (
          <div className="error-message p-3 bg-red-100 text-red-700 rounded-lg mb-3">
            {error}
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      
      <div className="input-group flex mb-2">
        <input 
          type="text" 
          ref={inputRef}
          className="flex-grow p-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask about farming, crops, soil..."
          disabled={isLoading}
        />
        <button 
          onClick={sendMessage}
          className="bg-blue-600 text-white p-3 font-medium hover:bg-blue-700 transition-colors disabled:bg-blue-400"
          disabled={isLoading}
        >
          {isLoading ? 'Sending...' : 'Send'}
        </button>
      </div>

      <div className="flex justify-center space-x-2 mb-4">
        <button 
          onClick={() => SpeechRecognition.startListening({ continuous: true, language: "en-IN" })}
          className={`px-4 py-2 rounded-lg ${listening ? 'bg-green-600' : 'bg-gray-600'} text-white`}
        >
          🎤 Start Listening
        </button>
        <button 
          onClick={SpeechRecognition.stopListening}
          className="px-4 py-2 bg-red-600 text-white rounded-lg"
        >
          ⏹️ Stop
        </button>
        <button 
          onClick={resetTranscript}
          className="px-4 py-2 bg-yellow-500 text-white rounded-lg"
        >
          🔄 Clear
        </button>
      </div>

      {transcript && (
        <div className="p-2 bg-gray-100 rounded-lg mb-2">
          <p className="text-sm text-gray-700">Speech input: {transcript}</p>
        </div>
      )}
      
      <style jsx>{`
        .user-message {
          background-color: #e3f2fd;
          margin-left: 20%;
        }
        
        .bot-message {
          background-color: #f1f8e9;
          margin-right: 20%;
        }
        
        .chat-messages::-webkit-scrollbar {
          width: 6px;
        }
        
        .chat-messages::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        
        .chat-messages::-webkit-scrollbar-thumb {
          background: #888;
          border-radius: 10px;
        }
        
        .chat-messages::-webkit-scrollbar-thumb:hover {
          background: #555;
        }
      `}</style>
    </div>
  );
};

export default Chatbot;