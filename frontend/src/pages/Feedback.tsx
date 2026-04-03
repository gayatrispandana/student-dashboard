import { useState } from 'react';

const courses = [
  "Advanced JavaScript (Frontend)",
  "Full Stack Web Development",
  "React & Next.js Mastery",
  "UI/UX Design Fundamentals"
];

const historyItems = [
  { course: "Intro to UX Design", rating: 5, date: "Oct 12, 2025", preview: "Preview: text Learn above nconmandation, text text and skills ovvaciations about thise…" },
  { course: "Intro to UX Design", rating: 5, date: "Oct 12, 2025", preview: "Preview: text Learn above nconmandation, text text and skills ovvaciations about thise…" },
  { course: "Intro to UX Design", rating: 5, date: "Oct 12, 2025", preview: "Preview: text Learn above nconmandation, text text and skills ovvaciations about thise…" }
];

export default function Feedback() {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [toggles, setToggles] = useState([true, true, true, true]);
  const [feedbackText, setFeedbackText] = useState('');
  const [suggestionText, setSuggestionText] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState<number | null>(null);
  const [selectedCourse, setSelectedCourse] = useState(courses[0]);

  const toggleCategory = (idx: number) => {
    const newToggles = [...toggles];
    newToggles[idx] = !newToggles[idx];
    setToggles(newToggles);
  };

  const emojis = ["😡", "😐", "😑", "😊", "😍"];

  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <div className="text-center mb-10 max-w-2xl mx-auto">
        <p className="text-gray-500 mt-3 font-medium text-[1rem]">Share your experience and help improve courses</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        
        {/* COLUMN 1 — Submit a New Review */}
        <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100 hover:shadow-md transition-shadow">
          <h2 className="text-[1.1rem] font-bold text-dark-text mb-6">Submit a New Review</h2>
          
          <div className="mb-6">
            <label className="block text-[0.9rem] font-bold text-gray-700 mb-3 uppercase tracking-wide">Give Feedback</label>
            
            <div className="mb-5">
              <label className="block text-[0.7rem] text-gray-400 font-extrabold uppercase tracking-widest mb-1.5 px-0.5">Course Selection</label>
              <div className="relative group">
                <select 
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 text-[0.9rem] text-gray-700 bg-white appearance-none cursor-pointer focus:border-orange-primary focus:ring-1 focus:ring-orange-primary/20 transition-all outline-none font-medium shadow-sm"
                >
                  {courses.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <i className="fas fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none text-xs group-hover:text-orange-primary transition-colors"></i>
              </div>
            </div>

            <div className="mb-5">
              <label className="block text-[0.7rem] text-gray-400 font-extrabold uppercase tracking-widest mb-2.5 px-0.5">Your Rating</label>
              <div className="flex gap-2 text-3xl">
                {[1, 2, 3, 4, 5].map((star) => (
                  <i 
                    key={star}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setRating(star)}
                    className={`fas fa-star cursor-pointer transition-all hover:scale-110 ${
                      (hoverRating || rating) >= star ? 'text-orange-500' : 'text-gray-200'
                    }`}
                  ></i>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center gap-1.5 mb-4">
                <label className="text-[0.7rem] text-gray-400 font-extrabold uppercase tracking-widest px-0.5">Feedback Categories</label>
                <span className="text-[0.65rem] text-gray-300 font-bold tracking-tight">(optional)</span>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {["Content Quality", "Instructor", "Practical Learning", "Overall Experience"].map((cat, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div 
                      onClick={() => toggleCategory(idx)}
                      className={`relative inline-flex h-5 w-10 cursor-pointer rounded-full transition-colors border-2 ${toggles[idx] ? 'bg-orange-600 border-orange-600' : 'bg-gray-200 border-gray-200'}`}
                    >
                      <span className={`absolute top-0.5 left-0.5 h-3 w-3 rounded-full bg-white shadow-md transform transition-transform ${toggles[idx] ? 'translate-x-5' : 'translate-x-0'}`}></span>
                    </div>
                    <span className="text-[0.75rem] font-bold text-gray-600 truncate">{cat}</span>
                  </div>
                ))}
              </div>
            </div>

            <textarea 
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              placeholder="Write your feedback…"
              className="w-full border border-gray-300 rounded-2xl px-4 py-4 text-[0.9rem] text-dark-text resize-y min-h-[140px] focus:border-orange-primary focus:ring-1 focus:ring-orange-primary/20 outline-none transition-all placeholder:text-gray-400 placeholder:font-medium shadow-sm font-medium"
            ></textarea>
            
            <button className="w-full bg-orange-600 hover:bg-orange-700 text-white font-extrabold rounded-xl py-4 text-[0.95rem] mt-6 transition-all transform hover:-translate-y-0.5 shadow-md flex items-center justify-center gap-2">
              Submit Feedback <i className="fas fa-paper-plane text-xs"></i>
            </button>
          </div>
        </div>

        {/* COLUMN 2 — Insights & Reactions */}
        <div className="flex flex-col gap-8">
          {/* Card 1 — Feedback Insights */}
          <div className="bg-white rounded-2xl shadow-sm p-7 border border-gray-100 hover:shadow-md transition-shadow">
            <h2 className="text-[1.1rem] font-bold text-dark-text mb-6">Feedback Insights</h2>
            
            <div className="bg-[#FAF9F6] rounded-2xl p-5 mb-5 border border-gray-100/50 shadow-inner">
              <label className="block text-[0.7rem] text-gray-400 font-extrabold uppercase tracking-widest mb-2 px-0.5">Average Rating Given</label>
              <div className="flex items-center gap-4">
                <span className="text-4xl font-extrabold text-dark-text">4.2</span>
                <div className="flex gap-1 text-xl">
                  <i className="fas fa-star text-orange-500"></i>
                  <i className="fas fa-star text-orange-500"></i>
                  <i className="fas fa-star text-orange-500"></i>
                  <i className="fas fa-star text-orange-500"></i>
                  <i className="fas fa-star text-orange-300"></i>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[0.7rem] text-gray-400 font-extrabold uppercase tracking-widest mb-1 px-0.5">Total Feedback Submitted</label>
              <span className="text-4xl font-extrabold text-dark-text">8</span>
            </div>
          </div>

          {/* Card 2 — Quick Reaction */}
          <div className="bg-white rounded-2xl shadow-sm p-7 border border-gray-100 hover:shadow-md transition-shadow">
            <h2 className="text-lg font-bold text-dark-text leading-tight">Quick Reaction</h2>
            <p className="text-[0.75rem] text-gray-400 font-medium mb-5">How was your experience?</p>
            
            <div className="flex gap-4 p-1">
              {emojis.map((emoji, idx) => (
                <button 
                  key={idx}
                  onClick={() => setSelectedEmoji(idx)}
                  className={`text-3xl p-1 rounded-full transition-all transform hover:scale-125 ${selectedEmoji === idx ? 'ring-4 ring-orange-100 scale-125 bg-orange-50 border border-orange-200 shadow-sm' : 'grayscale opacity-60 hover:grayscale-0 hover:opacity-100'}`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          {/* Card 3 — Suggestion Box */}
          <div className="bg-white rounded-2xl shadow-sm p-7 border border-gray-100 hover:shadow-md transition-shadow flex-1 flex flex-col">
            <h2 className="text-lg font-bold text-dark-text leading-tight">Suggestion Box</h2>
            <p className="text-[0.75rem] text-gray-400 font-medium mb-4">What can we improve?</p>
            <textarea 
              value={suggestionText}
              onChange={(e) => setSuggestionText(e.target.value)}
              className="flex-1 w-full border border-gray-300 rounded-xl px-4 py-3 text-[0.9rem] text-dark-text resize-y min-h-[120px] focus:border-orange-primary outline-none shadow-sm font-medium focus:ring-1 focus:ring-orange-primary/20"
            ></textarea>
          </div>
        </div>

        {/* COLUMN 3 — Feedback History */}
        <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100 hover:shadow-md transition-shadow flex flex-col">
          <h2 className="text-lg font-bold text-dark-text mb-6 px-1">Feedback History</h2>
          
          <div className="flex flex-col gap-6">
            {historyItems.map((item, idx) => (
              <div key={idx} className="group border-b border-gray-50 pb-6 last:border-0 hover:translate-x-1 transition-transform">
                <div className="flex justify-between items-start mb-2 pr-1">
                  <h4 className="font-bold text-[1rem] text-dark-text group-hover:text-orange-primary transition-colors leading-tight">{item.course}</h4>
                  <span className="bg-teal-50 text-teal-600 text-[0.65rem] font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-teal-100 shadow-sm">Submitted</span>
                </div>
                
                <div className="flex gap-1 text-xs text-orange-500 mb-2">
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                </div>

                <p className="text-[0.75rem] text-gray-500 font-medium leading-relaxed mb-4 line-clamp-2 px-0.5">
                  {item.preview}
                </p>

                <div className="flex justify-between items-center px-0.5">
                  <span className="text-[0.65rem] text-gray-400 font-bold uppercase tracking-tight">Submitted: {item.date}</span>
                  <a href="#" className="flex items-center gap-1.5 text-[0.7rem] font-bold text-gray-300 hover:text-orange-primary hover:scale-[1.02] transition-all">
                    <i className="fas fa-pencil-alt text-[0.6rem]"></i> Edit
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
      
    </div>
  );
}
