// Notes.jsx
import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Pin, 
  PinOff, 
  Edit3, 
  Trash2, 
  Mic, 
  Share2, 
  Cloud, 
  CloudOff,
  CheckCircle,
  XCircle,
  Save,
  X
} from 'lucide-react';

const Notes = () => {
  // State management
  const [notes, setNotes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [currentNote, setCurrentNote] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [showVoiceModal, setShowVoiceModal] = useState(false);
  const [voiceText, setVoiceText] = useState('');
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [syncStatus, setSyncStatus] = useState('synced');

  // Farming quotes
  const farmingQuotes = [
    "The farmer is the only man in our economy who buys everything at retail, sells everything at wholesale, and pays the freight both ways.",
    "Farming looks mighty easy when your plow is a pencil and you're a thousand miles from the corn field.",
    "Agriculture is our wisest pursuit, because it will in the end contribute most to real wealth, good morals, and happiness.",
    "The ultimate goal of farming is not the growing of crops, but the cultivation and perfection of human beings.",
    "To be a successful farmer, one must first know the nature of the soil."
  ];

  const [randomQuote, setRandomQuote] = useState('');

  // Colors for notes
  const noteColors = [
    { name: 'Green', value: '#D5E8D4' },
    { name: 'Yellow', value: '#FCF8E3' },
    { name: 'Blue', value: '#DAE8FC' },
    { name: 'Orange', value: '#FFE6CC' },
    { name: 'Purple', value: '#E1D5E7' },
    { name: 'Red', value: '#F8CECC' }
  ];

  // Initialize with sample notes if empty
  useEffect(() => {
    const storedNotes = localStorage.getItem('krishimitra-notes');
    if (storedNotes) {
      setNotes(JSON.parse(storedNotes));
    } else {
      // Sample notes for demonstration
      const sampleNotes = [
        {
          id: 1,
          title: 'Wheat Planting Schedule',
          content: 'Sow wheat between Nov 15-30. Use 40 kg seeds per acre. Apply first irrigation 20-25 days after sowing.',
          tags: ['wheat', 'planting', 'rabi'],
          color: '#D5E8D4',
          pinned: true,
          date: '2023-10-15'
        },
        {
          id: 2,
          title: 'Fertilizer for Tomato',
          content: 'Apply 10 tons FYM, 60 kg N, 50 kg P2O5, and 50 kg K2O per acre. Half N and full P & K at planting, remaining N 30 days after.',
          tags: ['tomato', 'fertilizer', 'kharif'],
          color: '#FFE6CC',
          pinned: false,
          date: '2023-09-22'
        }
      ];
      setNotes(sampleNotes);
      localStorage.setItem('krishimitra-notes', JSON.stringify(sampleNotes));
    }

    // Set random quote
    setRandomQuote(farmingQuotes[Math.floor(Math.random() * farmingQuotes.length)]);

    // Listen for online/offline status
    window.addEventListener('online', () => setIsOnline(true));
    window.addEventListener('offline', () => setIsOnline(false));

    return () => {
      window.removeEventListener('online', () => setIsOnline(true));
      window.removeEventListener('offline', () => setIsOnline(false));
    };
  }, []);

  // Save notes to localStorage whenever they change
  useEffect(() => {
    if (notes.length > 0) {
      localStorage.setItem('krishimitra-notes', JSON.stringify(notes));
    }
  }, [notes]);

  // Filter notes based on search query
  const filteredNotes = notes.filter(note => {
    const searchLower = searchQuery.toLowerCase();
    return (
      note.title.toLowerCase().includes(searchLower) ||
      note.content.toLowerCase().includes(searchLower) ||
      note.tags.some(tag => tag.toLowerCase().includes(searchLower))
    );
  });

  // Create a new note
  const createNewNote = () => {
    setCurrentNote({
      id: Date.now(),
      title: '',
      content: '',
      tags: [],
      color: '#FFFFFF',
      pinned: false,
      date: new Date().toISOString().split('T')[0]
    });
    setIsEditing(true);
  };

  // Save note
  const saveNote = () => {
    if (!currentNote.title.trim()) return;

    if (currentNote.id) {
      const updatedNotes = notes.map(note => 
        note.id === currentNote.id ? currentNote : note
      );
      setNotes(updatedNotes);
    } else {
      setNotes([...notes, {...currentNote, id: Date.now()}]);
    }
    
    setIsEditing(false);
    setCurrentNote(null);
    setSyncStatus('pending');
    
    // Simulate sync process
    setTimeout(() => {
      setSyncStatus('synced');
    }, 1500);
  };

  // Delete note
  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
    setSyncStatus('pending');
    
    // Simulate sync process
    setTimeout(() => {
      setSyncStatus('synced');
    }, 1500);
  };

  // Toggle pin status
  const togglePin = (id) => {
    const updatedNotes = notes.map(note => 
      note.id === id ? {...note, pinned: !note.pinned} : note
    );
    setNotes(updatedNotes);
  };

  // Start voice recording (simulated)
  const startVoiceRecording = () => {
    setIsRecording(true);
    setShowVoiceModal(true);
    
    // Simulate voice recording and transcription
    setTimeout(() => {
      setVoiceText('I need to check the soil pH for the tomato field tomorrow. Also, remember to order organic fertilizer.');
      setIsRecording(false);
    }, 3000);
  };

  // Add voice text to note
  const addVoiceTextToNote = () => {
    setCurrentNote({
      ...currentNote,
      content: currentNote.content ? `${currentNote.content}\n${voiceText}` : voiceText
    });
    setShowVoiceModal(false);
    setVoiceText('');
  };

  // Sync notes (simulated)
  const syncNotes = () => {
    setSyncStatus('syncing');
    
    // Simulate sync process
    setTimeout(() => {
      setSyncStatus('synced');
    }, 2000);
  };

  // Share note (simulated)
  const shareNote = (note) => {
    alert(`Sharing note: ${note.title}\nThis would open share options for WhatsApp/SMS.`);
  };

  // Render editor
  const renderEditor = () => {
    if (!isEditing) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden">
          <div className="flex justify-between items-center p-4 border-b" style={{ backgroundColor: currentNote.color }}>
            <input
              type="text"
              placeholder="Note Title"
              value={currentNote.title}
              onChange={(e) => setCurrentNote({...currentNote, title: e.target.value})}
              className="text-xl font-bold bg-transparent border-none outline-none w-full p-2"
            />
            <button onClick={() => setIsEditing(false)} className="p-1">
              <X size={24} />
            </button>
          </div>
          
          <div className="p-4">
            <textarea
              placeholder="Write your note here..."
              value={currentNote.content}
              onChange={(e) => setCurrentNote({...currentNote, content: e.target.value})}
              className="w-full h-64 p-2 border rounded-lg outline-none resize-none"
            />
            
            <div className="mt-4">
              <div className="flex items-center mb-2">
                <span className="font-medium mr-2">Tags:</span>
                <input
                  type="text"
                  placeholder="Add tags (comma separated)"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && e.target.value.trim()) {
                      setCurrentNote({
                        ...currentNote,
                        tags: [...currentNote.tags, e.target.value.trim()]
                      });
                      e.target.value = '';
                    }
                  }}
                  className="flex-1 p-2 border rounded-lg outline-none"
                />
              </div>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {currentNote.tags.map((tag, index) => (
                  <span key={index} className="px-2 py-1 rounded-full text-sm" style={{ backgroundColor: '#A4B465', color: 'white' }}>
                    {tag}
                    <button
                      onClick={() => {
                        const newTags = [...currentNote.tags];
                        newTags.splice(index, 1);
                        setCurrentNote({...currentNote, tags: newTags});
                      }}
                      className="ml-1"
                    >
                      <X size={14} />
                    </button>
                  </span>
                ))}
              </div>
              
              <div className="mb-4">
                <span className="font-medium mr-2">Color:</span>
                <div className="flex gap-2 mt-2">
                  {noteColors.map((color, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentNote({...currentNote, color: color.value})}
                      className={`w-8 h-8 rounded-full border-2 ${currentNote.color === color.value ? 'border-gray-800' : 'border-gray-300'}`}
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex justify-between p-4 border-t">
            <button
              onClick={startVoiceRecording}
              className="flex items-center px-4 py-2 rounded-lg"
              style={{ backgroundColor: '#F5ECD5' }}
            >
              <Mic size={18} className="mr-2" />
              Voice Note
            </button>
            
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentNote({...currentNote, pinned: !currentNote.pinned})}
                className={`flex items-center px-4 py-2 rounded-lg ${currentNote.pinned ? 'bg-amber-100' : 'bg-gray-100'}`}
              >
                {currentNote.pinned ? <PinOff size={18} className="mr-2" /> : <Pin size={18} className="mr-2" />}
                {currentNote.pinned ? 'Unpin' : 'Pin'}
              </button>
              
              <button
                onClick={saveNote}
                disabled={!currentNote.title.trim()}
                className="flex items-center px-4 py-2 rounded-lg text-white disabled:opacity-50"
                style={{ backgroundColor: '#626F47' }}
              >
                <Save size={18} className="mr-2" />
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Render voice modal
  const renderVoiceModal = () => {
    if (!showVoiceModal) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
          <h3 className="text-xl font-bold mb-4">Voice Note</h3>
          
          {isRecording ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mic size={32} className="text-red-600 animate-pulse" />
              </div>
              <p className="text-lg">Listening... Speak now</p>
              <p className="text-sm text-gray-500 mt-2">This is a simulation. In a real app, we would record audio.</p>
            </div>
          ) : (
            <>
              <p className="mb-2">Transcribed text:</p>
              <div className="p-4 border rounded-lg mb-4 bg-gray-50 min-h-24">
                {voiceText || "We couldn't capture any speech. Please try again."}
              </div>
              
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setShowVoiceModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg"
                >
                  Cancel
                </button>
                
                <button
                  onClick={addVoiceTextToNote}
                  disabled={!voiceText}
                  className="px-4 py-2 rounded-lg text-white disabled:opacity-50"
                  style={{ backgroundColor: '#626F47' }}
                >
                  Add to Note
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    );
  };

  // Render note card
  const renderNoteCard = (note) => {
    return (
      <div 
        key={note.id}
        className="rounded-2xl shadow-md p-4 h-64 flex flex-col overflow-hidden transition-transform duration-200 hover:scale-105"
        style={{ backgroundColor: note.color }}
      >
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-lg truncate">{note.title}</h3>
          {note.pinned && <Pin size={18} className="text-amber-600 flex-shrink-0" />}
        </div>
        
        <div className="text-sm text-gray-500 mb-2">{note.date}</div>
        
        <div className="flex-1 overflow-y-auto mb-3">
          <p className="whitespace-pre-line">{note.content}</p>
        </div>
        
        <div className="flex flex-wrap gap-1 mb-3">
          {note.tags.map((tag, index) => (
            <span 
              key={index} 
              className="px-2 py-1 rounded-full text-xs"
              style={{ backgroundColor: '#A4B465', color: 'white' }}
            >
              {tag}
            </span>
          ))}
        </div>
        
        <div className="flex justify-between items-center pt-2 border-t border-gray-200">
          <div className="flex gap-2">
            <button 
              onClick={() => {
                setCurrentNote(note);
                setIsEditing(true);
              }}
              className="p-1 rounded-full hover:bg-gray-200"
              title="Edit note"
            >
              <Edit3 size={16} />
            </button>
            
            <button 
              onClick={() => deleteNote(note.id)}
              className="p-1 rounded-full hover:bg-gray-200"
              title="Delete note"
            >
              <Trash2 size={16} />
            </button>
            
            <button 
              onClick={() => shareNote(note)}
              className="p-1 rounded-full hover:bg-gray-200"
              title="Share note"
            >
              <Share2 size={16} />
            </button>
          </div>
          
          <button 
            onClick={() => togglePin(note.id)}
            className="p-1 rounded-full hover:bg-gray-200"
            title={note.pinned ? "Unpin note" : "Pin note"}
          >
            {note.pinned ? <PinOff size={16} /> : <Pin size={16} />}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F5ECD5' }}>
      {/* Header */}
      <header className="p-4" style={{ backgroundColor: '#626F47' }}>
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">KrishiMitra Notes</h1>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-white">
              {syncStatus === 'synced' ? (
                <CheckCircle size={20} className="text-green-300" />
              ) : syncStatus === 'syncing' ? (
                <Cloud size={20} className="animate-pulse" />
              ) : (
                <CloudOff size={20} className="text-amber-300" />
              )}
              <span className="text-sm">
                {syncStatus === 'synced' ? 'Synced' : syncStatus === 'syncing' ? 'Syncing...' : 'Pending'}
              </span>
            </div>
            
            <button 
              onClick={syncNotes}
              disabled={syncStatus === 'syncing' || !isOnline}
              className="flex items-center gap-1 px-3 py-1 rounded-lg text-sm disabled:opacity-50"
              style={{ backgroundColor: '#A4B465' }}
              title={!isOnline ? "You're offline" : "Sync your notes"}
            >
              <Cloud size={16} />
              Sync
            </button>
          </div>
        </div>
      </header>

      {/* Motivational Quote */}
      <div className="p-4 bg-white shadow-sm">
        <div className="max-w-6xl mx-auto text-center italic text-gray-700">
          "{randomQuote}"
        </div>
      </div>

      {/* Search Bar */}
      <div className="p-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search notes by title, content, or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2"
              style={{ focusBorderColor: '#626F47' }}
            />
          </div>
          
          <button
            onClick={startVoiceRecording}
            className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-white"
            style={{ backgroundColor: '#F0BB78' }}
          >
            <Mic size={18} />
            Voice Note
          </button>
        </div>
      </div>

      {/* Notes Grid */}
      <main className="p-4">
        <div className="max-w-6xl mx-auto">
          {filteredNotes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Pinned notes first */}
              {filteredNotes
                .filter(note => note.pinned)
                .map(renderNoteCard)}
              
              {/* Other notes */}
              {filteredNotes
                .filter(note => !note.pinned)
                .map(renderNoteCard)}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-48 h-48 mx-auto mb-6 flex items-center justify-center rounded-full" style={{ backgroundColor: '#A4B465' }}>
                <svg className="w-24 h-24 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
              </div>
              <h2 className="text-2xl font-bold mb-2">No notes yet!</h2>
              <p className="text-gray-600 mb-6">Start writing to keep track of your farming activities and observations.</p>
              <button
                onClick={createNewNote}
                className="px-6 py-3 rounded-lg text-white flex items-center gap-2 mx-auto"
                style={{ backgroundColor: '#626F47' }}
              >
                <Plus size={20} />
                Create Your First Note
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Floating Action Button */}
      <button
        onClick={createNewNote}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full flex items-center justify-center shadow-lg text-white hover:scale-110 transition-transform"
        style={{ backgroundColor: '#626F47' }}
      >
        <Plus size={24} />
      </button>

      {/* Editor Modal */}
      {renderEditor()}

      {/* Voice Note Modal */}
      {renderVoiceModal()}
    </div>
  );
};

export default Notes;