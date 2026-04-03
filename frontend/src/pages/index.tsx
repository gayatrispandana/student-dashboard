import { useState, useMemo, useEffect } from 'react';
import { 
  AreaChart, Area, BarChart, Bar, RadarChart, Radar, PolarGrid, 
  PolarAngleAxis, XAxis, YAxis, ResponsiveContainer 
} from 'recharts';

// --- Types & Constants ---

export type MyCoursesData = {
  id: number;
  title: string;
  desc: string;
  tag: string;
  progress: number;
  lastAccess: string;
  icon: string;
  btnText: string;
  tagStyle?: string;
  btnStyle?: string;
  btnColor?: string;
};

const INITIAL_COURSES_DATA: MyCoursesData[] = [
  { id: 1, title: 'JavaScript Deep Dive', desc: 'Advanced patterns and architecture for modern JS apps.', tag: 'Cohort', progress: 75, lastAccess: 'Last accessed 9 hours ago', icon: '/assets/js.png', btnText: 'Resume' },
  { id: 2, title: 'SQL Fundamentals', desc: 'Building robust database foundations for scalable applications.', tag: 'On-demand', progress: 60, lastAccess: 'Last accessed 9 hours ago', icon: '/assets/sql.png', btnText: 'Start' },
  { id: 3, title: 'Intro to HTML/CSS', desc: 'Mastering the basics of web structure and styling.', tag: 'Workshop', progress: 20, lastAccess: 'Last accessed 9 hours ago', icon: '/assets/html5.png', btnText: 'View', btnStyle: 'transparent', btnColor: 'text-orange-primary border-orange-primary' },
  { id: 4, title: 'AI Project Cohort', desc: 'Build AI Chatbot - Full-Stack App with modern technologies.', tag: 'Cohort', progress: 65, lastAccess: 'Last accessed 1 day ago', icon: '/assets/js.png', btnText: 'Resume' },
  { id: 5, title: 'Career Planning Workshop', desc: 'Strategy for landing your dream role in tech.', tag: 'Workshop', progress: 0, lastAccess: 'Not started yet', icon: '/assets/recommended.png', btnText: 'Start' },
  { id: 6, title: 'Data Science FinTech', desc: 'Analyze financial data and build prediction models.', tag: 'Cohort', progress: 45, lastAccess: 'Last accessed 2 days ago', icon: '/assets/python.png', btnText: 'Resume' },
  { id: 7, title: 'UI/UX Masterclass', desc: 'Master modern design principles and user experience research.', tag: 'Workshop', progress: 85, lastAccess: 'Last accessed 3 hours ago', icon: '/assets/uiux.png', btnText: 'View', tagStyle: 'text-[#10B981] bg-[#ECFDF5]', btnStyle: 'transparent', btnColor: 'text-orange-primary border-orange-primary' },
  { id: 8, title: 'Intro to HTML/CSS', desc: 'Semantic web and accessibility best practices.', tag: 'Upcoming', progress: 10, lastAccess: 'Last accessed 9 hours ago', icon: '/assets/html5.png', btnText: 'View', tagStyle: 'text-blue-600 bg-blue-50', btnStyle: 'transparent', btnColor: 'text-orange-primary border-orange-primary' },
];

const ANALYSIS_SCORE_EVOLUTION = [
  { name: 'Jun', score: 20 },
  { name: 'Jul', score: 35 },
  { name: 'Aug', score: 45 },
  { name: 'Sep', score: 60 },
  { name: 'Oct', score: 70 },
  { name: 'Nov', score: 78 },
  { name: 'Dec', score: 85 },
];

const ANALYSIS_PERFORMANCE = [
  { name: 'C1', score: 45 },
  { name: 'C2', score: 60 },
  { name: 'C3', score: 75 },
  { name: 'D4', score: 50 },
  { name: 'C5', score: 80 },
  { name: 'E6', score: 65 },
];

const ANALYSIS_SKILL_DATA = [
  { subject: 'Frontend', A: 45, B: 70 },
  { subject: 'Backend', A: 70, B: 45 },
  { subject: 'AI', A: 30, B: 60 },
];

const FEEDBACK_COURSES = [
  "Advanced JavaScript (Frontend)",
  "Full Stack Web Development",
  "React & Next.js Mastery",
  "UI/UX Design Fundamentals"
];

const FEEDBACK_HISTORY = [
  { course: "Intro to UX Design", rating: 5, date: "Oct 12, 2025", preview: "Preview: text Learn above nconmandation, text text and skills ovvaciations about thise…" },
  { course: "Intro to UX Design", rating: 5, date: "Oct 12, 2025", preview: "Preview: text Learn above nconmandation, text text and skills ovvaciations about thise…" },
  { course: "Intro to UX Design", rating: 5, date: "Oct 12, 2025", preview: "Preview: text Learn above nconmandation, text text and skills ovvaciations about thise…" }
];

type LeaderboardRow = { rank: string; rankClass: string; name: string; score: string; progress: number | null; progressText?: string; isCurrentUser: boolean; opacity: number; nameColor: string; };

const SETTINGS_NOTIFICATION_LABELS = [
  "Email notifications",
  "Course updates",
  "Assignment reminders",
  "Announcements",
  "Messages"
];

// --- Dashboard ---

export function Dashboard() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Complete Quiz', checked: true },
    { id: 2, text: 'Submit Project', checked: true },
    { id: 3, text: 'Join Workshop', checked: false },
  ]);

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, checked: !t.checked } : t));
  };

  return (
    <div className="animate-fade-in">
      <div className="grid grid-cols-12 gap-6 mb-8">
        <div className="col-span-6 bg-white p-6 rounded-2xl shadow-sm border border-border-soft flex justify-between relative overflow-hidden">
          <div className="z-10 relative">
            <h2 className="text-2xl font-bold mb-2">Today's Focus</h2>
            <p className="text-gray-text mb-6">The biggest card in coonees today</p>
            <div className="flex flex-col gap-3 mb-6">
              {tasks.map(task => (
                <label key={task.id} className="flex items-center gap-3 cursor-pointer group">
                  <input 
                    type="checkbox" 
                    checked={task.checked} 
                    onChange={() => toggleTask(task.id)}
                    className="w-5 h-5 accent-[#10B981] rounded cursor-pointer"
                  />
                  <span className={`text-[1.05rem] font-medium transition-colors ${task.checked ? 'text-[#10B981] line-through' : 'text-dark-text group-hover:text-orange-primary'}`}>
                    {task.text}
                  </span>
                </label>
              ))}
            </div>
            <button className="bg-orange-primary text-white border-none py-3 px-6 rounded-lg font-bold cursor-pointer transition-all shadow-md hover:-translate-y-1 hover:shadow-lg">
              Start Next Task
            </button>
          </div>
          <img src="/assets/illustration.png" alt="Study Desk" className="w-[180px] h-[180px] object-contain self-end absolute right-4 bottom-4 z-0" />
        </div>

        <div className="col-span-3 bg-white p-6 rounded-2xl shadow-sm border border-border-soft flex flex-col items-center">
          <div className="w-[120px] h-[120px] rounded-full flex items-center justify-center mb-6 relative shadow-inner" style={{ background: 'conic-gradient(var(--orange-primary) 72%, #f3f4f6 0)' }}>
            <div className="w-[100px] h-[100px] bg-white rounded-full flex items-center justify-center text-2xl font-bold">
              72%
            </div>
          </div>
          <div className="w-full mb-3">
            <div className="flex justify-between text-sm font-semibold mb-1">
              <span>Python Master</span>
              <span>72%</span>
            </div>
            <div className="h-[8px] bg-[#E5E7EB] rounded-full overflow-hidden">
              <div className="h-full bg-orange-primary rounded-full transition-all duration-1000 w-[72%]"></div>
            </div>
          </div>
          <div className="w-full mb-3">
            <div className="flex justify-between text-sm font-semibold mb-1">
              <span>SQL Fundamentals</span>
              <span>32%</span>
            </div>
            <div className="h-[8px] bg-[#E5E7EB] rounded-full overflow-hidden">
              <div className="h-full bg-orange-primary rounded-full transition-all duration-1000 w-[32%]"></div>
            </div>
          </div>
          <div className="w-full mb-3">
            <div className="flex justify-between text-[0.8rem] font-semibold mb-1 text-gray-text opacity-90">
              <span>Python (Advanced)</span>
              <span>87%</span>
            </div>
            <div className="h-[6px] bg-[#E5E7EB] rounded-full overflow-hidden">
              <div className="h-full bg-dark-teal rounded-full transition-all duration-1000 w-[87%]"></div>
            </div>
          </div>
          <div className="w-full">
            <div className="flex justify-between text-[0.8rem] font-semibold mb-1 text-gray-text opacity-90">
              <span>Cloud Fundamentals</span>
              <span>75%</span>
            </div>
            <div className="h-[6px] bg-[#E5E7EB] rounded-full overflow-hidden">
              <div className="h-full bg-dark-teal rounded-full transition-all duration-1000 w-[75%]"></div>
            </div>
          </div>
        </div>

        <div className="col-span-3 bg-[#3E2723] text-white p-6 rounded-2xl shadow-sm relative overflow-hidden">
          <h3 className="text-xl font-bold mb-2 flex items-center gap-2"><i className="fas fa-bullhorn"></i> Announcements</h3>
          <p className="text-sm opacity-80 mb-6">Special cards for announcements</p>
          <div className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] p-4 rounded-xl mb-4">
            <h4 className="font-bold mb-1">Exam Schedule Update</h4>
            <p className="text-xs opacity-80 leading-relaxed">Final exams for React module have been rescheduled to next Friday.</p>
          </div>
          <div className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] p-4 rounded-xl">
            <h4 className="font-bold mb-1">New Career Workshop</h4>
            <p className="text-xs opacity-80 leading-relaxed">Join us on Monday for a deep dive into portfolio building.</p>
          </div>
          <button className="bg-transparent border-none text-white text-sm font-bold mt-4 cursor-pointer hover:underline">
            Read More &rarr;
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-7">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold">Active Courses</h3>
            <a href="#" className="font-semibold text-orange-primary hover:underline text-sm">View All</a>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-border-soft flex flex-col">
              <div className="flex gap-2 mb-4">
                <span className="text-xs font-bold text-orange-primary bg-orange-soft px-2 py-1 rounded-md">Cohort</span>
                <span className="text-xs font-bold text-orange-primary bg-orange-soft px-2 py-1 rounded-md">Advanced</span>
              </div>
              <h4 className="text-[1.1rem] font-bold mb-2">Advanced React & Node.js</h4>
              <p className="text-sm text-gray-text font-medium mb-6">Progress: 87%</p>
              <div className="mt-auto flex justify-between items-center">
                <div className="flex gap-2">
                  <i className="fab fa-react text-[#61DAFB] text-xl"></i>
                  <i className="fab fa-node-js text-[#68A063] text-xl"></i>
                </div>
                <button className="bg-orange-primary text-white py-2 px-5 rounded-md font-bold hover:shadow-md transition-shadow">Resume</button>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-sm border border-border-soft flex flex-col">
              <div className="flex gap-2 mb-4">
                <span className="text-xs font-bold text-orange-primary bg-orange-soft px-2 py-1 rounded-md">Workshop</span>
                <span className="text-xs font-bold text-orange-primary bg-orange-soft px-2 py-1 rounded-md">Cloud</span>
              </div>
              <h4 className="text-[1.1rem] font-bold mb-2">Cloud Solutions Architect</h4>
              <p className="text-sm text-gray-text font-medium mb-6">Progress: 75%</p>
              <div className="mt-auto flex justify-between items-center">
                <div className="flex gap-2">
                  <i className="fas fa-cloud text-blue-500 text-xl"></i>
                  <i className="fab fa-aws text-[#FF9900] text-xl"></i>
                </div>
                <button className="bg-orange-primary text-white py-2 px-5 rounded-md font-bold hover:shadow-md transition-shadow">Resume</button>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-3">
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-border-soft h-full">
            <h3 className="text-[1.1rem] font-bold mb-1">Leaderboard</h3>
            <p className="text-xs text-gray-text mb-5">Upcoming Sessions</p>
            <div className="flex flex-col gap-4 relative">
              <div className="absolute left-[3px] top-2 bottom-2 w-px bg-border-soft z-0"></div>
              <div className="pl-4 relative">
                <div className="absolute left-[1px] top-1.5 w-1.5 h-1.5 rounded-full bg-orange-primary z-10"></div>
                <p className="text-sm font-bold">10:00 AM</p>
                <p className="text-sm text-gray-text leading-tight mt-1">React State Management Q&A</p>
              </div>
              <div className="pl-4 relative">
                <div className="absolute left-[1px] top-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 z-10"></div>
                <p className="text-sm font-bold">2:00 PM</p>
                <p className="text-sm text-gray-text leading-tight mt-1">Career Planning Workshop</p>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-2">
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-border-soft h-full">
            <h3 className="text-sm text-[#DC2626] font-bold flex items-center gap-2 mb-4">
              <i className="fas fa-exclamation-triangle"></i> Urgent tasks today
            </h3>
            <div className="flex flex-col gap-3">
              <div className="bg-[#FEF2F2] p-3 rounded-r-md border-l-4 border-[#DC2626]">
                <p className="text-xs font-bold text-[#DC2626] mb-1">10:00 AM</p>
                <p className="text-xs font-semibold">PM! Exam React Quiz&</p>
              </div>
              <div className="bg-white p-3 rounded-r-md border-l-4 border-orange-primary shadow-sm border-t border-b border-r border-[#f3f4f6]">
                <p className="text-xs font-bold text-orange-primary mb-1">2:00 PM</p>
                <p className="text-xs font-semibold">PM Career Planning Workshop</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-5 bg-white p-6 rounded-2xl shadow-sm border border-border-soft flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold">Recommendations</h3>
            <div className="flex gap-2">
              <button className="w-8 h-8 rounded-full border border-border-soft flex items-center justify-center text-gray-text hover:text-dark-text hover:bg-gray-50 transition-colors"><i className="fas fa-chevron-left text-xs"></i></button>
              <button className="w-8 h-8 rounded-full border border-border-soft flex items-center justify-center text-gray-text hover:text-dark-text hover:bg-gray-50 transition-colors"><i className="fas fa-chevron-right text-xs"></i></button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 flex-grow">
            <div className="bg-gray-50 p-4 rounded-xl border border-border-soft flex flex-col justify-between">
              <div>
                <span className="text-[0.65rem] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded inline-block mb-3 border border-blue-100">Popular</span>
                <h4 className="font-bold text-[0.95rem] leading-tight mb-2">Machine Learning Fundamentals</h4>
              </div>
              <button className="mt-4 text-xs font-bold w-full bg-white border border-border-soft rounded-lg py-2 hover:border-gray-400 transition-colors shadow-sm text-dark-text">View Course</button>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl border border-border-soft flex flex-col justify-between">
              <div>
                <i className="fab fa-docker text-[#2496ED] text-3xl mb-3 mt-1"></i>
                <h4 className="font-bold text-[0.95rem] leading-tight mb-2">Docker Mastery</h4>
              </div>
              <button className="mt-4 text-xs font-bold w-full bg-white border border-border-soft rounded-lg py-2 hover:border-gray-400 transition-colors shadow-sm text-dark-text">View Course</button>
            </div>
          </div>
        </div>

        <div className="col-span-3 bg-white p-6 rounded-2xl shadow-sm border border-border-soft flex flex-col relative justify-center items-center">
          <div className="w-full flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold">Your Rank</h3>
            <i className="fas fa-trophy text-orange-primary opacity-80"></i>
          </div>
          <div className="flex items-end justify-center gap-2 h-[80px] mb-4 w-full flex-grow">
            <div className="flex flex-col items-center">
              <img src="/assets/avatar.png" className="w-[30px] h-[30px] rounded-full border-2 border-white shadow-sm -mb-2 z-10" />
              <div className="w-8 h-10 bg-gray-200 rounded-t-md flex items-end justify-center pb-1 text-xs font-bold text-gray-text">2</div>
            </div>
            <div className="flex flex-col items-center">
              <i className="fas fa-crown text-orange-primary mb-1 text-[0.8rem]"></i>
              <img src="/assets/avatar.png" className="w-[36px] h-[36px] rounded-full border-2 border-orange-primary shadow-sm -mb-2 z-10" />
              <div className="w-10 h-14 bg-orange-soft rounded-t-md flex items-end justify-center pb-1.5 text-sm font-bold text-orange-primary border border-orange-primary">1</div>
            </div>
            <div className="flex flex-col items-center">
              <img src="/assets/avatar.png" className="w-[30px] h-[30px] rounded-full border-2 border-white shadow-sm -mb-2 z-10" />
              <div className="w-8 h-7 bg-gray-200 rounded-t-md flex items-end justify-center pb-1 text-xs font-bold text-gray-text">3</div>
            </div>
          </div>
          <p className="text-[0.75rem] font-bold text-center text-dark-text opacity-90"><i className="fas fa-medal text-orange-primary mr-1"></i> Top 5% this week!</p>
        </div>

        <div className="col-span-4 bg-white p-6 rounded-2xl shadow-sm border border-border-soft flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold flex items-center gap-2"><i className="fas fa-award text-orange-primary"></i> Certificates Section</h3>
            <a href="#" className="font-semibold text-orange-primary hover:underline text-sm">View All</a>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2 -mx-2 px-2 custom-scrollbar flex-grow">
            {[1, 2, 3].map((item) => (
              <div key={item} className="min-w-[150px] flex-shrink-0 border border-border-soft rounded-xl overflow-hidden flex flex-col group cursor-pointer hover:shadow-md transition-shadow bg-white">
                <div className="h-[70px] bg-[linear-gradient(135deg,#10B981_0%,#047857_100%)] flex items-center justify-center relative overflow-hidden text-center mx-1 mt-1 rounded-t-lg">
                  <i className="fab fa-python text-white text-4xl opacity-10 absolute right-[-5px] bottom-[-5px] transform rotate-[15deg]"></i>
                  <i className="fas fa-certificate text-white text-2xl drop-shadow-sm"></i>
                </div>
                <div className="px-3 py-4 flex-grow flex flex-col items-center text-center">
                  <h5 className="text-[0.7rem] font-bold leading-snug mb-3 text-dark-text opacity-90">Python for Data Science Certificate</h5>
                  <button className="mt-auto text-[0.65rem] font-bold text-[#047857] bg-white border border-gray-200 rounded-md px-3 py-1.5 group-hover:border-[#047857] group-hover:bg-[#F0FDF4] hover:shadow-sm w-full transition-all flex justify-center items-center gap-1.5 whitespace-nowrap">
                    View / Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Analysis ---

export function Analysis() {
  return (
    <div className="animate-fade-in pb-16">
      <div className="mb-8">
        <h1 className="text-[2rem] font-bold text-dark-text font-sans">Learning Insights</h1>
        <p className="text-gray-500 mt-1 font-medium text-[0.9rem]">Understand your performance and improve smarter</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-[1.05rem] font-bold text-dark-text">You are improving by</h3>
              <i className="fas fa-ellipsis-h text-gray-400 cursor-pointer hover:text-gray-600"></i>
            </div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                <i className="fas fa-arrow-up"></i>
              </div>
              <span className="text-3xl font-extrabold text-green-600">+15% <small className="text-sm font-bold text-gray-400 ml-1">this week</small></span>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <i className="fas fa-bullseye text-orange-primary text-sm w-5 text-center"></i>
                <div className="text-[0.85rem] font-medium text-gray-600">Your weakest area: <span className="font-bold text-orange-primary">React Hooks</span></div>
              </div>
              <div className="flex items-center gap-3">
                <i className="fas fa-star text-orange-primary text-sm w-5 text-center"></i>
                <div className="text-[0.85rem] text-dark-text font-medium">Strongest area: JavaScript fundamentals</div>
              </div>
              <div className="flex items-center gap-3">
                <i className="fas fa-medal text-orange-primary text-sm w-5 text-center"></i>
                <div className="text-[0.85rem] text-dark-text font-medium">Ahead of <span className="font-bold text-orange-primary">70%</span> learners</div>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 rounded-xl p-4 mt-6 flex items-start gap-3 border border-gray-100">
            <p className="text-[0.75rem] text-gray-500 italic flex-1 leading-relaxed">
              Actionable insight: Let vousIlusi the AI helper to enkanore the insight.
            </p>
            <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
               <i className="fas fa-robot text-orange-primary"></i>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-[0.9rem] font-bold text-dark-text uppercase tracking-wide">Weekly/Monthly Score Evolution</h3>
            <i className="fas fa-ellipsis-h text-gray-400 cursor-pointer hover:text-gray-600"></i>
          </div>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ANALYSIS_SCORE_EVOLUTION}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ccede8" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#ccede8" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" hide />
                <YAxis hide />
                <Area type="monotone" dataKey="score" stroke="#2D6A6A" fillOpacity={1} fill="url(#colorScore)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-between text-[0.7rem] text-gray-400 font-bold mt-4 px-2 uppercase tracking-widest">
            {['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(m => <span key={m}>{m}</span>)}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-[0.9rem] font-bold text-dark-text uppercase tracking-wide">Performance by Course</h3>
            <i className="fas fa-ellipsis-h text-gray-400 cursor-pointer hover:text-gray-600"></i>
          </div>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ANALYSIS_PERFORMANCE}>
                <XAxis dataKey="name" hide />
                <YAxis hide />
                <Bar dataKey="score" fill="#1B3535" radius={[6, 6, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-between text-[0.7rem] text-gray-400 font-extrabold mt-4 px-2 tracking-widest">
            {['C1', 'C2', 'C3', 'D4', 'C5', 'E6'].map(c => <span key={c}>{c}</span>)}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-[0.95rem] font-bold text-dark-text">Special Skill Analysis</h3>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 text-[0.65rem] font-bold uppercase tracking-wide">
                <span className="w-2.5 h-2.5 bg-red-500 rounded-sm"></span> Weak
              </div>
              <div className="flex items-center gap-1.5 text-[0.65rem] font-bold uppercase tracking-wide">
                <span className="w-2.5 h-2.5 bg-dark-teal rounded-sm"></span> Strong
              </div>
              <i className="fas fa-ellipsis-h text-gray-400 cursor-pointer hover:text-gray-600 ml-2"></i>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={ANALYSIS_SKILL_DATA}>
                  <PolarGrid stroke="#f3f4f6" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fontWeight: 700, fill: '#6b7280' }} />
                  <Radar name="Weak" dataKey="A" stroke="#ef4444" fill="#fee2e2" fillOpacity={0.5} />
                  <Radar name="Strong" dataKey="B" stroke="#1B3535" fill="#1B3535" fillOpacity={0.15} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-col gap-6 pr-4">
               {[
                 { label: 'Frontend', val: 70 },
                 { label: 'Backend', val: 45 },
                 { label: 'AI', val: 60 }
               ].map(s => (
                 <div key={s.label}>
                   <div className="flex justify-between items-end mb-2">
                     <span className="text-[0.85rem] font-bold text-gray-600 tracking-wide uppercase">{s.label}</span>
                     <span className="text-[0.85rem] font-extrabold text-dark-text">{s.val}%</span>
                   </div>
                   <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden shadow-inner">
                     <div className="bg-orange-primary h-full rounded-full shadow-sm" style={{ width: `${s.val}%` }}></div>
                   </div>
                 </div>
               ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow flex flex-col justify-between">
          <div className="mb-6">
            <div className="flex justify-between items-center">
              <h3 className="text-[0.95rem] font-bold text-dark-text">Core improvement recommendations</h3>
              <i className="fas fa-ellipsis-h text-gray-400 cursor-pointer hover:text-gray-600"></i>
            </div>
            <p className="text-[0.75rem] text-gray-400 font-medium mt-1">AI-powered suggestions to improve your coding profile.</p>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar">
            {[
              { text: 'Focus on React Hooks to improve frontend skills', btn: 'Go to Course' },
              { text: 'Practice more SQL queries manually for data integrity', btn: 'Go to Course' },
              { text: 'Complete pending assignments to boost rank', btn: 'Go to Assignments' },
              { text: 'Master Next.js Server Components', btn: 'Go to Course' }
            ].map((rec, idx) => (
              <div key={idx} className="bg-gray-50 rounded-2xl p-5 min-w-[200px] flex flex-col justify-between border border-gray-100 shadow-sm hover:border-orange-primary/20 transition-colors group">
                <p className="text-[0.8rem] text-gray-700 font-bold leading-relaxed mb-6 group-hover:text-dark-text">{rec.text}</p>
                <button className="bg-orange-600 hover:bg-orange-700 text-white text-[0.75rem] font-bold rounded-lg px-4 py-2.5 w-full transition-all transform hover:-translate-y-0.5 shadow-sm">
                  {rec.btn}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-[0.85rem] font-bold text-dark-text uppercase tracking-wide">Goal tracking</h3>
            <i className="fas fa-ellipsis-h text-gray-400 cursor-pointer hover:text-gray-600"></i>
          </div>
          <p className="text-[0.7rem] text-gray-400 font-bold uppercase tracking-widest leading-none mb-1">Your goal:</p>
          <p className="text-[0.95rem] font-extrabold text-dark-text mb-6">Become Frontend Developer</p>
          <div>
            <div className="flex justify-between text-[0.75rem] font-bold text-gray-400 mb-2">
              <span>Progress</span>
              <span className="text-orange-primary">65%</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2 shadow-inner">
               <div className="bg-orange-primary h-full rounded-full transition-all" style={{ width: '65%' }}></div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-[0.85rem] font-bold text-dark-text uppercase tracking-wide">Comparative Insights</h3>
            <i className="fas fa-ellipsis-h text-gray-400 cursor-pointer hover:text-gray-600"></i>
          </div>
          <div className="space-y-4">
             <div className="flex items-center gap-3">
               <i className="fas fa-check-circle text-green-500 text-sm"></i>
               <span className="text-[0.75rem] font-bold text-gray-600 leading-tight">Ahead of 70% of learners</span>
             </div>
             <div className="flex items-center gap-3">
               <i className="fas fa-trophy text-orange-primary text-sm"></i>
               <span className="text-[0.75rem] font-bold text-gray-600 leading-tight">Rank improved by 3 positions</span>
             </div>
             <div className="flex items-center gap-3">
               <i className="fas fa-clock text-gray-400 text-sm"></i>
               <span className="text-[0.75rem] font-bold text-gray-600 leading-tight">Top performers spend 2 more hours</span>
             </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[0.85rem] font-bold text-dark-text uppercase tracking-wide">Consistency</h3>
            <i className="fas fa-ellipsis-h text-gray-400 cursor-pointer hover:text-gray-600"></i>
          </div>
          <div className="flex items-center gap-2 mb-4">
             <i className="fas fa-fire text-orange-primary"></i>
             <span className="text-[0.75rem] font-extrabold text-dark-text tracking-wide uppercase">5-day learning streak</span>
          </div>
          <div className="grid grid-cols-7 gap-1.5 justify-center">
             {Array.from({ length: 35 }).map((_, i) => (
               <div key={i} className={`w-3.5 h-3.5 rounded-sm shadow-sm ${i % 7 === 0 ? 'bg-dark-teal' : i % 5 === 0 ? 'bg-orange-300' : 'bg-gray-100'}`}></div>
             ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[0.85rem] font-bold text-dark-text uppercase tracking-wide">Achievements</h3>
            <i className="fas fa-ellipsis-h text-gray-400 cursor-pointer hover:text-gray-600"></i>
          </div>
          <div className="flex justify-center items-center gap-4 mb-6">
             <div className="flex flex-col items-center group">
               <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-500 border border-orange-100 group-hover:bg-orange-100 transition-colors shadow-sm">
                 <i className="fas fa-bolt"></i>
               </div>
               <span className="text-[0.6rem] font-bold mt-2 text-gray-500 uppercase tracking-widest">Fast</span>
             </div>
             <div className="flex flex-col items-center scale-110 relative z-10 group">
               <div className="w-11 h-11 rounded-full bg-orange-600 flex items-center justify-center text-white border-2 border-white shadow-lg group-hover:bg-orange-700 transition-colors">
                 <i className="fas fa-star"></i>
               </div>
               <span className="text-[0.6rem] font-bold mt-2 text-orange-600 uppercase tracking-widest">Top</span>
             </div>
             <div className="flex flex-col items-center group">
               <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-500 border border-orange-100 group-hover:bg-orange-100 transition-colors shadow-sm">
                 <i className="fas fa-crown"></i>
               </div>
               <span className="text-[0.6rem] font-bold mt-2 text-gray-500 uppercase tracking-widest">Perform</span>
             </div>
          </div>
          <div>
            <div className="flex justify-between text-[0.65rem] font-bold text-gray-400 uppercase tracking-wider mb-2">
              <span>Next Milestone</span>
              <span className="text-orange-primary font-extrabold">70%</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-1.5 mb-1 shadow-inner">
               <div className="bg-orange-primary h-full rounded-full" style={{ width: '70%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Certificates ---

export function Certificates() {
  return (
    <div className="-mx-8 -mt-2 -mb-10 min-h-[calc(100vh-85px)] bg-white p-8 pb-20 relative text-sans">
      <div className="flex flex-col lg:flex-row gap-6 max-w-7xl mx-auto">
        <div className="flex-1 flex flex-col min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-8 gap-4">
            <div>
              <p className="text-sm text-gray-500 mt-1.5 font-medium">Your achievements and completed courses</p>
            </div>
            <div className="border border-gray-400/80 rounded-full px-4 py-1.5 text-sm text-gray-600 font-bold shadow-sm w-fit bg-white/50">
              Total Certificates Earned: 5
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 mb-8 bg-white rounded-xl px-4 py-4 shadow-[0_1px_3px_rgba(0,0,0,0.05)] border border-gray-100">
            <div className="relative flex items-center">
              <i className="fas fa-search absolute left-3.5 text-gray-400 text-sm"></i>
              <input type="text" placeholder="Search..." className="border border-gray-200 rounded-lg py-2 pl-9 pr-3 text-sm w-56 outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/20 transition-all font-medium placeholder:text-gray-400 placeholder:font-medium" />
            </div>
            <div className="flex gap-2">
              <button className="bg-gray-800 hover:bg-black text-white rounded-full px-5 py-1.5 text-sm font-bold shadow-sm transition-colors">All</button>
              <button className="border border-gray-300 text-gray-600 rounded-full px-5 py-1.5 text-sm hover:bg-gray-50 font-bold transition-colors">Recent</button>
              <button className="border border-gray-300 text-gray-600 rounded-full px-5 py-1.5 text-sm hover:bg-gray-50 font-bold transition-colors">Old</button>
            </div>
            <div className="ml-auto flex flex-wrap items-center gap-3">
              <span className="text-sm text-gray-500 font-medium">Sort by:</span>
              <div className="border border-gray-300 rounded-lg px-3.5 py-1.5 text-sm flex items-center gap-2 cursor-pointer hover:bg-gray-50 bg-white font-medium shadow-sm transition-colors text-gray-700">
                Latest first <i className="fas fa-chevron-down text-gray-400 text-[0.65rem] text-center ml-1"></i>
              </div>
              <div className="border border-gray-300 rounded-lg px-3.5 py-1.5 text-sm flex items-center gap-2 cursor-pointer hover:bg-gray-50 bg-white font-medium shadow-sm transition-colors text-gray-700">
                Alphabetical <i className="fas fa-chevron-down text-gray-400 text-[0.65rem] text-center ml-1"></i>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
             {[
               { title: 'Advanced React & Next.js', org: 'E-Learning Platform' },
               { title: 'Machine Learning Fundamentals', org: 'organization organization organisation' },
               { title: 'Data Science & FinTech', org: 'organization organization organisation' },
               { title: 'Cloud Architecture Solutions', org: 'E-Learning Platform / organization organization organisation' },
               { title: 'JavaScript Deep Dive', org: 'E-Learning Platform / organization organization organisation' },
               { title: 'SQL Masterclass', org: 'E-Learning Platform / organization organization organisation' },
             ].map((cert, idx) => (
               <div key={idx} className="bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all group cursor-pointer">
                  <div className="relative h-40 bg-gradient-to-br from-teal-800 to-teal-600 p-4 flex flex-col items-center justify-center text-center overflow-hidden border-b border-gray-100 group-hover:brightness-105 transition-all">
                     <div className="absolute inset-0 opacity-10">
                       <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                         <defs>
                           <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                             <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
                           </pattern>
                         </defs>
                         <rect width="100%" height="100%" fill="url(#grid)" />
                       </svg>
                     </div>
                     <p className="text-[0.45rem] text-teal-100/70 font-bold uppercase tracking-[0.2em] mb-3 flex items-center justify-center gap-1.5 relative z-10">
                       <i className="fas fa-building border border-teal-100/30 p-1 rounded-[2px]"></i> organisation
                     </p>
                     <h3 className="text-white font-serif text-[1rem] font-medium leading-tight mb-3 px-4 text-center z-10">{cert.title}</h3>
                     <p className="text-teal-50 font-serif italic text-[0.8rem] mb-4 z-10">Alex Addison</p>
                     <div className="w-6 h-6 rounded-full bg-yellow-400 absolute bottom-3 border-[2px] border-white/90 shadow-md flex flex-col items-center justify-center overflow-hidden z-10">
                       <div className="w-full h-full bg-gradient-to-br from-yellow-300 via-amber-400 to-yellow-600"></div>
                     </div>
                     <div className="absolute top-2.5 right-2.5 bg-green-500 text-white text-[0.65rem] font-bold tracking-wide rounded-full px-2.5 py-0.5 shadow-sm z-10 uppercase">
                        Completed
                     </div>
                  </div>
                  <div className="p-4.5 flex flex-col flex-1 bg-white">
                     <h4 className="text-[0.95rem] font-bold text-gray-900 group-hover:text-orange-600 transition-colors line-clamp-1 leading-tight">{cert.title}</h4>
                     <p className="text-[0.75rem] text-gray-500 font-medium mt-1.5 line-clamp-1" title={cert.org}>{cert.org}</p>
                     <p className="text-[0.7rem] font-bold text-gray-400 mt-1 mb-4 flex items-center gap-1">Oct 15, 2025 <span className="text-gray-300 mx-0.5">|</span> Visakhapatnam time</p>
                     <div className="flex gap-2 mt-auto">
                        <button className="border border-gray-300 rounded-lg px-2.5 py-2 text-[0.75rem] flex items-center justify-center gap-1.5 hover:bg-gray-50 transition-colors flex-1 text-gray-700 font-bold shadow-sm">
                          <i className="fas fa-eye text-gray-400"></i> View
                        </button>
                        <button className="bg-orange-500 text-white rounded-lg px-2.5 py-2 text-[0.75rem] flex items-center justify-center gap-1.5 hover:bg-orange-600 hover:scale-105 transition-all flex-1 font-bold shadow-sm">
                          <i className="fas fa-download"></i> Download
                        </button>
                        <button className="border border-gray-300 rounded-lg px-2.5 py-2 text-[0.75rem] flex items-center justify-center gap-1.5 hover:bg-gray-50 transition-colors flex-1 text-gray-700 font-bold shadow-sm">
                          <i className="fas fa-share-alt text-gray-400"></i> Share
                        </button>
                     </div>
                  </div>
               </div>
             ))}
          </div>
        </div>

        <div className="w-full lg:w-72 flex-shrink-0 flex flex-col gap-6 pt-1">
           <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
              <h3 className="text-[1.05rem] font-bold text-gray-900 mb-5">Achievement Summary</h3>
              <div className="flex flex-col gap-4">
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5 text-[0.85rem] text-gray-600 font-medium">
                       <i className="fas fa-medal text-orange-500 w-4 text-center text-lg"></i> Total Certs:
                    </div>
                    <span className="text-[0.95rem] font-extrabold text-gray-900">5</span>
                 </div>
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5 text-[0.85rem] text-gray-600 font-medium">
                       <i className="fas fa-fire text-orange-500 w-4 text-center text-lg"></i> Streak:
                    </div>
                    <span className="text-[0.95rem] font-extrabold text-orange-500">120 Days</span>
                 </div>
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5 text-[0.85rem] text-gray-600 font-medium">
                       <i className="fas fa-check-circle text-green-500 w-4 text-center text-lg"></i> Completed:
                    </div>
                    <span className="text-[0.95rem] font-extrabold text-gray-900">15</span>
                 </div>
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5 text-[0.85rem] text-gray-500 font-medium">
                       <i className="fas fa-layer-group text-gray-400 w-4 text-center text-lg"></i> Organized
                    </div>
                 </div>
              </div>
           </div>

           <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
              <h3 className="text-[1.05rem] font-bold text-gray-900 mb-4">Share Section</h3>
              <button className="bg-[#0077B5] hover:bg-[#006097] text-white rounded-lg px-4 py-2.5 text-sm font-bold flex items-center justify-center gap-2 w-full transition-colors shadow-sm">
                <i className="fab fa-linkedin text-xl"></i> LinkedIn
              </button>
              <div className="flex items-center gap-3.5 mt-5 border border-gray-200 rounded-xl p-2 hover:bg-gray-50 transition-colors cursor-pointer group shadow-sm">
                 <div className="bg-gradient-to-br from-teal-800 to-teal-600 rounded-lg w-14 h-11 flex-shrink-0 flex items-center justify-center relative overflow-hidden group-hover:brightness-110 shadow-inner">
                   <i className="fas fa-certificate text-white/30 text-2xl absolute"></i>
                   <span className="text-[0.3rem] text-white absolute bottom-1 right-1 font-serif italic text-shadow">AA</span>
                 </div>
                 <p className="text-[0.8rem] text-gray-600 font-bold leading-tight">Check out my new certificate!</p>
              </div>
              <p className="text-[0.7rem] font-medium text-gray-400 mt-3.5 leading-relaxed bg-gray-50 p-2 rounded-lg border border-gray-100">
                 Check out my new certificate! organizationorganisation organisation
              </p>
           </div>
        </div>
      </div>
      <i className="fas fa-sparkles fixed bottom-8 right-8 text-gray-300 opacity-40 text-4xl pointer-events-none drop-shadow-sm"></i>
    </div>
  );
}

// --- Cohorts ---

export function Cohorts() {
  return (
    <div className="animate-fade-in relative z-0 pb-16">
      <div className="mb-8">
        <p className="text-gray-500 mt-1 font-medium">Collaborate, build, and learn with your team</p>
        <p className="text-sm text-gray-400 mt-2 font-bold">3 Active Cohorts | 1 Completed</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_280px] gap-8">
        <div className="flex flex-col gap-8">
          <section>
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <i className="fas fa-users text-dark-teal"></i> Active Cohort
            </h2>
            <div className="bg-white rounded-xl shadow-sm p-6 w-full border border-border-soft">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold">AI Project Cohort</h3>
                  <p className="text-sm text-gray-500 mt-1 font-medium">Build AI Chatbot - Full-Stack App</p>
                </div>
                <div className="flex -ml-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <img key={i} src="/assets/avatar.png" className="w-[36px] h-[36px] rounded-full border-2 border-white -ml-2 opacity-90 shadow-sm" alt="Member" style={{ zIndex: 10 - i }} />
                  ))}
                </div>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-sm text-dark-text">Team: Innovators</span>
                <span className="font-extrabold text-lg text-dark-text">65%</span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full mb-6">
                <div className="h-full bg-orange-500 rounded-full w-[65%]"></div>
              </div>
              <div className="flex justify-between items-center flex-wrap gap-4">
                <p className="text-xs text-gray-500 font-medium">Next session time: Tuesday, Oct 26, 11:00 AM (Visakhapatnam time)</p>
                <div className="flex gap-3">
                  <button className="border border-gray-300 hover:bg-gray-50 text-dark-text font-bold rounded-lg px-4 py-2 text-sm transition-colors shadow-sm">Go to Workspace</button>
                  <button className="bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-lg px-4 py-2 text-sm shadow-sm transition-colors">Join Session</button>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <i className="fas fa-hands-helping text-blue-500"></i> Team & Collaboration
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl shadow-sm border border-border-soft p-5 flex flex-col">
                <h3 className="font-bold mb-4 text-[1.1rem]">Team Members List</h3>
                <div className="flex flex-col gap-3 mb-6">
                  {['Alex Johnson · PM', 'Sarah Chen · UX Designer', 'Kenjiro Tanaka · Frontend', 'Maria Garcia · Backend'].map((role, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <img src="/assets/avatar.png" className="w-[32px] h-[32px] rounded-full object-cover" alt="Member" />
                      <span className="text-sm font-semibold">{role}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-auto">
                  <p className="text-xs font-extrabold text-gray-400 uppercase tracking-wider mb-3">Quick actions</p>
                  <div className="flex flex-col gap-2">
                    <button className="w-full border border-gray-300 hover:bg-gray-50 rounded-lg py-2 text-sm font-bold transition-colors shadow-sm">Message Team</button>
                    <button className="w-full border border-gray-300 hover:bg-gray-50 rounded-lg py-2 text-sm font-bold transition-colors shadow-sm">Open Discussions</button>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-border-soft p-5">
                <h3 className="font-bold mb-1 flex items-center gap-2"><i className="fas fa-calendar-alt text-gray-400"></i> Upcoming Sessions</h3>
                <p className="text-xs text-gray-500 font-medium mb-6">Timeline</p>
                <div className="relative pl-3 border-l-2 border-gray-100 flex flex-col gap-5 pb-2">
                  <div className="relative">
                    <div className="absolute -left-[17px] top-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white shadow-sm"></div>
                    <p className="font-bold text-[0.9rem] leading-tight mb-1">Oct 26 Sync</p>
                    <p className="text-[0.7rem] font-bold text-gray-400 mb-2">Oct 26 · 11AM</p>
                    <button className="bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-[0.7rem] font-bold py-1 px-4 shadow-sm transition-colors">Join</button>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[17px] top-1 w-3 h-3 bg-white border-2 border-gray-300 rounded-full"></div>
                    <p className="font-bold text-[0.9rem] leading-tight text-gray-text opacity-90 mb-1">Oct 28 Backend Review</p>
                    <p className="text-[0.7rem] font-bold text-gray-400 mb-2">Oct 28 · 1PM</p>
                    <button className="bg-gray-100 text-gray-400 cursor-not-allowed rounded-lg text-[0.7rem] font-bold py-1 px-4">Join</button>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[17px] top-1 w-3 h-3 bg-white border-2 border-gray-300 rounded-full"></div>
                    <p className="font-bold text-[0.9rem] leading-tight text-gray-text opacity-90 mb-1">Nov 2 Pitch Prep</p>
                    <p className="text-[0.7rem] font-bold text-gray-400 mb-2">Nov 2 · 9AM</p>
                    <button className="bg-gray-100 text-gray-400 cursor-not-allowed rounded-lg text-[0.7rem] font-bold py-1 px-4">Join</button>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-border-soft p-5">
                <h3 className="font-bold mb-6 flex items-center gap-2"><i className="fas fa-clock text-gray-400"></i> Deadlines</h3>
                <div className="flex flex-col gap-3">
                  <div className="bg-red-500 text-white rounded-lg p-3 flex flex-col relative overflow-hidden shadow-sm">
                    <div className="flex justify-between items-start mb-2 z-10">
                      <span className="font-bold text-[0.85rem]">Project Submission</span>
                      <span className="text-[0.85rem] font-bold opacity-90">Oct 29</span>
                    </div>
                    <div className="flex justify-between items-end mt-1 z-10">
                      <span className="text-xs font-medium opacity-90">Oct 29</span>
                      <span className="text-[0.65rem] font-extrabold bg-white text-red-600 px-2 py-0.5 rounded-sm uppercase tracking-wider shadow-sm">Urgent</span>
                    </div>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-3 flex flex-col shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-bold text-[0.85rem] text-dark-text">Docs Complete</span>
                      <span className="text-[0.85rem] font-bold text-gray-500">Nov 1</span>
                    </div>
                    <span className="text-xs font-medium text-gray-400 mt-1">Nov 1</span>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-3 flex flex-col shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-bold text-[0.85rem] text-dark-text">Feedback Form</span>
                      <span className="text-[0.85rem] font-bold text-gray-500">Nov 5</span>
                    </div>
                    <span className="text-xs font-medium text-gray-400 mt-1">Nov 5</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <i className="fas fa-folder-open text-orange-primary"></i> All Cohorts
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { title: 'Data Science FinTech', subtitle: 'Analyze Financial Data', percent: 45, status: 'Ongoing', type: 'text-green-500' },
                { title: 'Data & Science FinTech', subtitle: 'Analyze Financial Data', percent: 30, status: 'Ongoing', type: 'text-green-500' },
                { title: 'Cloud Architecture', subtitle: 'Design Scalable Apps', percent: 80, status: 'Ongoing', type: 'text-green-500' },
                { title: 'Cloud Architecture', subtitle: 'Design Scalable Apps', percent: 100, status: 'Completed', type: 'text-green-600' },
                { title: 'Cohort Masters', subtitle: 'Design Scalable Apps', percent: 100, status: 'Completed', type: 'text-green-600' },
                { title: 'Cohort Analysis', subtitle: 'Design Scalable Apps', percent: 100, status: 'Completed', type: 'text-green-600' },
                { title: 'Cohort Learn More', subtitle: 'Chatbot PoC', percent: 100, statusIcon: true },
                { title: 'Cohort Chatbot PoC', subtitle: 'Chatbot PoC', percent: 100, statusIcon: true },
              ].map((c, i) => (
                <div key={i} className="bg-white rounded-xl shadow-sm p-4 flex flex-col justify-between border border-border-soft hover:-translate-y-1 transition-transform cursor-pointer">
                  <div>
                    <h4 className="font-bold text-[0.95rem] leading-tight mb-1 text-dark-text">{c.title}</h4>
                    <p className="text-xs font-medium text-gray-400 mb-5">{c.subtitle}</p>
                  </div>
                  <div>
                    <div className="h-1.5 bg-gray-200 rounded-full mb-3">
                      <div className="h-full bg-teal-700 rounded-full" style={{ width: `${c.percent}%` }}></div>
                    </div>
                    <div className="flex justify-between items-center mb-5">
                      <span className="text-xs text-gray-400 font-bold">Progress</span>
                      {c.statusIcon ? (
                        <i className="fas fa-check-circle text-green-500"></i>
                      ) : (
                        <span className={`text-[0.7rem] font-bold ${c.type}`}>{c.status}</span>
                      )}
                    </div>
                    <button className="w-full border border-gray-300 rounded-lg text-[0.8rem] text-dark-text font-bold py-1.5 hover:bg-gray-50 transition-colors shadow-sm">View Details</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="sticky top-24 self-start">
          <div className="bg-white rounded-xl shadow-sm p-5 border border-border-soft">
            <h3 className="text-[1.1rem] font-bold mb-8 flex items-center gap-2 text-center justify-center text-dark-text">
              <i className="fas fa-chart-bar text-orange-primary"></i> Cohort Leaderboard
            </h3>
            <div className="flex items-end justify-center gap-3 h-[180px] pb-4">
              <div className="flex flex-col items-center w-20">
                <div className="w-[36px] h-[36px] rounded-full bg-gray-100 flex items-center justify-center text-gray-400 mb-2 z-10 shadow-sm border-2 border-white"><i className="fas fa-medal"></i></div>
                <div className="text-xs font-bold mb-1 text-gray-text">#2</div>
                <div className="w-full bg-gray-50 border border-t-2 border-gray-300 rounded-t-xl h-[80px] flex flex-col items-center pt-3 shadow-inner">
                  <span className="text-[0.55rem] uppercase tracking-wide font-bold text-center leading-tight mb-1 px-1 text-dark-text">Code Masters</span>
                  <span className="text-[0.65rem] font-extrabold text-gray-text">+4500</span>
                </div>
              </div>
              <div className="flex flex-col items-center w-24">
                <div className="w-[48px] h-[48px] rounded-full bg-[#FEF3C7] flex items-center justify-center text-[#D97706] mb-2 z-10 shadow-md border-2 border-white text-xl"><i className="fas fa-crown"></i></div>
                <div className="text-sm font-bold text-orange-600 mb-1">#1</div>
                <div className="w-full bg-orange-50 border border-t-2 border-orange-400 rounded-t-xl h-[110px] flex flex-col items-center pt-4 shadow-inner">
                  <span className="text-[0.6rem] uppercase tracking-wide font-extrabold text-center leading-tight mb-1 text-orange-900">Innovators</span>
                  <span className="text-[0.75rem] font-extrabold text-orange-600">+5600</span>
                </div>
              </div>
              <div className="flex flex-col items-center w-20">
                <div className="w-[36px] h-[36px] rounded-full bg-orange-soft flex items-center justify-center text-orange-primary mb-2 z-10 shadow-sm border-2 border-white"><i className="fas fa-medal"></i></div>
                <div className="text-xs font-bold mb-1 text-gray-text">#3</div>
                <div className="w-full bg-gray-50 border border-t-2 border-gray-300 rounded-t-xl h-[60px] flex flex-col items-center pt-2 shadow-inner">
                  <span className="text-[0.55rem] uppercase tracking-wide font-bold text-center leading-tight mb-1 px-1 text-dark-text">Design Guild</span>
                  <span className="text-[0.65rem] font-extrabold text-gray-text">+3200</span>
                </div>
              </div>
            </div>
            <button className="w-full mt-4 text-xs font-bold text-orange-600 bg-orange-soft py-2.5 rounded-lg border border-orange-primary/20 hover:bg-orange-100 hover:border-orange-primary transition-all shadow-sm">View Full Standings</button>
          </div>
        </div>
      </div>
      <button className="fixed bottom-6 right-6 bg-dark-text hover:bg-black shadow-xl text-white rounded-xl px-5 py-3 text-sm font-bold transition-transform hover:-translate-y-1 z-50 flex items-center gap-2">
        <i className="fas fa-comment-dots text-orange-primary text-lg"></i> Feedback
      </button>
    </div>
  );
}

// --- Feedback ---

export function Feedback() {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [toggles, setToggles] = useState([true, true, true, true]);
  const [feedbackText, setFeedbackText] = useState('');
  const [suggestionText, setSuggestionText] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState<number | null>(null);
  const [selectedCourse, setSelectedCourse] = useState(FEEDBACK_COURSES[0]);

  const toggleCategory = (idx: number) => {
    const newToggles = [...toggles];
    newToggles[idx] = !newToggles[idx];
    setToggles(newToggles);
  };

  const emojis = ["😡", "😐", "😑", "😊", "😍"];

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-10 max-w-2xl mx-auto">
        <p className="text-gray-500 mt-3 font-medium text-[1rem]">Share your experience and help improve courses</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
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
                  {FEEDBACK_COURSES.map(c => <option key={c} value={c}>{c}</option>)}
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

        <div className="flex flex-col gap-8">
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

        <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100 hover:shadow-md transition-shadow flex flex-col">
          <h2 className="text-lg font-bold text-dark-text mb-6 px-1">Feedback History</h2>
          <div className="flex flex-col gap-6">
            {FEEDBACK_HISTORY.map((item, idx) => (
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

// --- Leaderboard ---

export function Leaderboard() {
  const tableData: LeaderboardRow[] = [
    { rank: '#1', rankClass: 'text-gray-text font-extrabold', name: 'Name / Team Name', score: '5,800 pts', progress: 95, isCurrentUser: false, opacity: 1, nameColor: 'text-dark-text' },
    { rank: '#2', rankClass: 'text-gray-text font-extrabold', name: 'David Kim', score: '5,800 pts', progress: 90, isCurrentUser: false, opacity: 1, nameColor: 'text-dark-text' },
    { rank: '#5', rankClass: 'text-orange-primary font-extrabold', name: 'Alex Johnson', score: '2,450 pts', progress: 50, isCurrentUser: true, opacity: 1, nameColor: 'text-dark-text' },
    { rank: '#4', rankClass: 'text-gray-text font-extrabold', name: 'David Kim', score: '5,800 pts', progress: 85, isCurrentUser: false, opacity: 1, nameColor: 'text-dark-text' },
    { rank: '#6', rankClass: 'text-gray-text font-extrabold', name: 'Sarah Lee', score: '5,200 pts', progress: 80, progressText: undefined, isCurrentUser: false, opacity: 1, nameColor: 'text-dark-text' },
    { rank: '#7', rankClass: 'text-gray-text font-extrabold', name: 'Kenjiro Tanaka', score: '4,900 pts', progress: 70, isCurrentUser: false, opacity: 1, nameColor: 'text-dark-text' },
    { rank: '#8', rankClass: 'text-gray-text font-extrabold', name: 'Mana Kazai', score: '4,900 pts', progress: 65, isCurrentUser: false, opacity: 1, nameColor: 'text-dark-text' },
    { rank: '19', rankClass: 'text-gray-text font-extrabold', name: 'Alex Johnson', score: '2,450 pts', progress: 30, isCurrentUser: false, opacity: 0.8, nameColor: 'text-dark-text' },
    { rank: '20+', rankClass: 'text-gray-text font-extrabold', name: 'Auto / Team Name', score: '1,300 pts', progress: 15, isCurrentUser: false, opacity: 1, nameColor: 'text-dark-text' },
  ];

  return (
    <div className="animate-fade-in relative z-0">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_340px] gap-8">
        {/* Main Column */}
        <div>
          {/* Header */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-border-soft mb-6">
            <p className="text-gray-text mb-6">Track your performance and compete with others</p>
            <div className="flex gap-4">
              <span className="bg-transparent border border-border-soft text-dark-text px-4 py-1.5 rounded-full text-sm font-bold">Your Rank: #5</span>
              <span className="bg-transparent border border-border-soft text-dark-text px-4 py-1.5 rounded-full text-sm font-bold">Top 10% of learners</span>
            </div>
          </div>

          <div className="flex items-center gap-4 mb-6 text-lg font-bold">
            Individual Leaderboard
            <label className="relative inline-block w-11 h-6 ml-2">
              <input type="checkbox" defaultChecked className="opacity-0 w-0 h-0 peer" />
              <span className="absolute cursor-pointer top-0 left-0 right-0 bottom-0 bg-gray-300 transition duration-400 rounded-full peer-checked:bg-dark-teal before:absolute before:content-[''] before:h-[18px] before:w-[18px] before:left-[3px] before:bottom-[3px] before:bg-white before:transition before:duration-400 before:rounded-full before:shadow-sm peer-checked:before:translate-x-[20px]"></span>
            </label>
          </div>

          {/* User Rank Highlight */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-border-soft mb-6">
            <h3 className="text-lg font-bold mb-6">🔥 1. User Rank Highlight</h3>
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <span className="text-6xl font-extrabold text-orange-primary leading-none">#5</span>
                <img src="/assets/avatar.png" alt="Alex" className="w-[60px] h-[60px] rounded-full" />
                <span className="text-2xl font-extrabold">Alex Johnson</span>
              </div>
              <div className="text-right">
                <span className="text-gray-text text-sm font-medium">Score:</span>
                <div className="text-4xl font-extrabold leading-tight mb-1">2,450 PTS</div>
                <div className="text-sm text-gray-text">You're ahead of <span className="font-extrabold text-dark-text">80%</span> of learners</div>
              </div>
            </div>
            <div className="mt-8">
              <div className="flex justify-between text-sm font-bold mb-2">
                <span className="text-dark-teal">User vs. average</span>
                <span className="text-gray-text relative -left-[10%]">Average</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full relative">
                <div className="h-full bg-dark-teal rounded-full w-[80%]"></div>
                <div className="absolute left-[50%] top-[-8px] bottom-[-8px] w-[3px] bg-gray-400 rounded-full z-10"></div>
              </div>
            </div>
          </div>

          {/* Top Performers */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-border-soft mb-6">
            <h3 className="text-lg font-bold mb-8">🏆 Top Performers</h3>
            <div className="flex justify-around text-center items-end pt-4">
              <div className="flex flex-col items-center">
                <div className="w-[45px] h-[45px] rounded-full flex items-center justify-center text-2xl -mb-5 z-10 shadow-md text-white bg-gradient-to-br from-gray-200 to-gray-400"><i className="fas fa-medal"></i></div>
                <div className="w-[65px] h-[65px] rounded-full bg-gray-100 border-4 border-white shadow-sm flex items-center justify-center"><i className="fas fa-user-astronaut text-3xl text-gray-400 mt-2"></i></div>
                <span className="text-[0.85rem] text-gray-text mt-3 font-medium">Name</span>
                <span className="font-extrabold text-lg mb-1">Sarah Lee</span>
                <span className="font-extrabold text-orange-primary text-lg">5,200 PTS</span>
              </div>
              
              <div className="flex flex-col items-center -translate-y-5">
                <div className="w-[45px] h-[45px] rounded-full flex items-center justify-center text-2xl -mb-5 z-10 shadow-md text-[#713F12] bg-gradient-to-br from-[#FDE047] to-[#EAB308]"><i className="fas fa-crown"></i></div>
                <div className="w-[75px] h-[75px] rounded-full bg-gray-100 border-4 border-white shadow-sm flex items-center justify-center"><i className="fas fa-user-ninja text-4xl text-gray-400 mt-3"></i></div>
                <span className="text-[0.85rem] text-gray-text mt-3 font-medium">Name</span>
                <span className="font-extrabold text-xl mb-1">David Kim</span>
                <span className="font-extrabold text-orange-primary text-xl">5,800 PTS</span>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="w-[45px] h-[45px] rounded-full flex items-center justify-center text-2xl -mb-5 z-10 shadow-md text-white bg-gradient-to-br from-[#FDBA74] to-[#D97706]"><i className="fas fa-medal"></i></div>
                <div className="w-[65px] h-[65px] rounded-full bg-gray-100 border-4 border-white shadow-sm flex items-center justify-center"><i className="fas fa-user-graduate text-3xl text-gray-400 mt-2"></i></div>
                <span className="text-[0.85rem] text-gray-text mt-3 font-medium">Name</span>
                <span className="font-extrabold text-lg mb-1">Kenjiro Tanaka</span>
                <span className="font-extrabold text-orange-primary text-lg">4,900 PTS</span>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl shadow-sm border border-border-soft overflow-hidden pr-2">
            <div className="p-6 pb-4">
              <div className="flex gap-4 items-center flex-wrap">
                <div className="bg-white border border-border-soft px-4 py-2 rounded-lg cursor-pointer">
                  <span className="text-sm">Course: <span className="font-bold">All Courses</span></span> <i className="fas fa-chevron-down text-[0.7rem] ml-2"></i>
                </div>
                <div className="bg-white border border-border-soft px-4 py-2 rounded-lg cursor-pointer">
                  <span className="text-sm">Cohort: <span className="font-bold">All Cohorts</span></span> <i className="fas fa-chevron-down text-[0.7rem] ml-2"></i>
                </div>
                <div className="bg-white border border-border-soft px-4 py-2 rounded-lg cursor-pointer">
                  <span className="text-sm">Time Range: <span className="font-bold">Overall</span></span> <i className="fas fa-chevron-down text-[0.7rem] ml-2"></i>
                </div>
                <div className="flex-grow"></div>
                <div className="flex bg-gray-100 rounded-lg p-1">
                  <button className="bg-white text-dark-text border-none px-4 py-1.5 rounded font-bold shadow-sm">Score</button>
                  <button className="bg-transparent text-gray-text border-none px-4 py-1.5 rounded font-medium">Activity</button>
                </div>
              </div>
            </div>

            <div className="overflow-y-auto max-h-[450px] custom-scrollbar px-6 mb-6">
              <table className="w-full text-left border-collapse">
                <thead className="bg-white sticky top-0 z-10">
                  <tr>
                    <th className="py-4 px-4 border-b-2 border-border-soft text-gray-text font-semibold text-sm uppercase tracking-wide w-[10%]">Rank</th>
                    <th className="py-4 px-4 border-b-2 border-border-soft text-gray-text font-semibold text-sm uppercase tracking-wide w-[40%]">Name / Team Name</th>
                    <th className="py-4 px-4 border-b-2 border-border-soft text-gray-text font-semibold text-sm uppercase tracking-wide w-[20%]">Score</th>
                    <th className="py-4 px-4 border-b-2 border-border-soft text-gray-text font-semibold text-sm uppercase tracking-wide w-[30%]">Progress</th>
                  </tr>
                </thead>
                <tbody>
                  {tableData.map((row, i) => (
                    <tr key={i} className={`group transition-colors hover:bg-gray-50 ${row.isCurrentUser ? 'bg-[#FEF2F2] border-l-4 border-orange-primary hover:bg-[#FEF2F2]' : ''}`}>
                      <td className={`py-5 px-4 border-b border-border-soft ${row.isCurrentUser ? 'border-b-[#FCA5A5]' : ''}`}>
                        <span className={row.rankClass}>{row.rank}</span>
                      </td>
                      <td className={`py-5 px-4 border-b border-border-soft ${row.isCurrentUser ? 'border-b-[#FCA5A5]' : ''}`}>
                        <div className="flex items-center gap-3">
                          {row.name.includes('Alex') ? (
                            <img src="/assets/avatar.png" className="w-[30px] h-[30px] rounded-full" style={{ opacity: row.opacity }} alt="Avatar" />
                          ) : row.name.includes('Name / Team') ? (
                            <img src="/assets/avatar.png" className="w-[30px] h-[30px] rounded-full grayscale" alt="Avatar" />
                          ) : (
                            <div className="w-[30px] h-[30px] rounded-full bg-gray-200"></div>
                          )}
                          <span className={`font-bold ${row.isCurrentUser ? 'text-dark-text font-extrabold' : row.nameColor}`}>{row.name}</span>
                        </div>
                      </td>
                      <td className={`py-5 px-4 border-b border-border-soft ${row.isCurrentUser ? 'border-b-[#FCA5A5]' : ''}`}>
                        <strong className={row.isCurrentUser ? 'text-orange-primary' : 'text-dark-text'}>{row.score}</strong>
                      </td>
                      <td className={`py-5 px-4 border-b border-border-soft ${row.isCurrentUser ? 'border-b-[#FCA5A5]' : ''}`}>
                        {row.progress !== null ? (
                          <div className="h-[6px] bg-gray-200 rounded-full w-full">
                            <div className="h-full rounded-full" style={{ width: `${row.progress}%`, backgroundColor: row.isCurrentUser ? 'var(--orange-primary)' : '#047857' }}></div>
                          </div>
                        ) : (
                          <span className="text-sm text-gray-text font-semibold">{row.progressText}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <aside>
          {/* Insights */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-border-soft mb-6">
            <h3 className="text-lg font-bold mb-6">📊 Performance Insights</h3>
            <h4 className="text-sm font-medium text-gray-text mb-4 uppercase tracking-wider">Insights</h4>
            
            <div className="flex justify-between items-center py-3 border-b border-border-soft">
              <span className="font-semibold text-dark-text">Rank change</span>
              <span className="font-bold text-[#047857]"><i className="fas fa-arrow-up"></i> 2 positions</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-border-soft">
              <span className="font-semibold text-dark-text">Recent activity</span>
              <span className="font-medium text-sm">Completed 3 assignments</span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className="font-semibold text-dark-text">Improvement tips</span>
              <span className="font-medium text-sm">Completed 3 assignments</span>
            </div>
            
            <p className="text-xs text-gray-text mt-6 text-center">Visakhapatnam time: Recent Activity updated Oct 26</p>
          </div>

          {/* Achievements */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-border-soft">
            <h3 className="text-lg font-bold mb-6">🏅 Achievements</h3>
            
            <div className="flex justify-between text-center mt-2">
              <div className="flex flex-col items-center flex-1">
                <div className="w-[60px] h-[60px] rounded-full bg-[#FEF3C7] text-[#D97706] flex items-center justify-center text-3xl mb-3"><i className="fas fa-star"></i></div>
                <span className="text-[0.8rem] font-bold text-dark-text leading-tight">Top Performer</span>
              </div>
              <div className="flex flex-col items-center flex-1">
                <div className="w-[60px] h-[60px] rounded-full bg-orange-soft text-orange-primary flex items-center justify-center text-3xl mb-3"><i className="fas fa-stopwatch"></i></div>
                <span className="text-[0.8rem] font-bold text-dark-text leading-tight">Fast Learner</span>
              </div>
              <div className="flex flex-col items-center flex-1">
                <div className="w-[60px] h-[60px] rounded-full bg-orange-soft text-orange-primary flex items-center justify-center text-3xl mb-3"><i className="fas fa-star-half-alt"></i></div>
                <span className="text-[0.8rem] font-bold text-dark-text leading-tight">Consistency<br />Star</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

// --- Messages ---

export function Messages() {
  return (
    <div className="flex-1 flex w-full bg-white overflow-hidden shadow-sm border-t border-gray-200">

      {/* COLUMN 1 - Conversations List */}
      <div className="w-[300px] flex flex-col border-r border-gray-200 bg-white shrink-0">
        <div className="p-4 border-b border-gray-100 flex flex-col pt-5">
          <div className="flex gap-2 mb-4">
            <button className="bg-gray-800 hover:bg-black transition-colors text-white rounded-lg text-sm font-semibold px-3 py-1.5 flex-1 shadow-sm">Start new conversation</button>
            <button className="border border-gray-300 rounded-lg p-1.5 hover:bg-gray-50 flex items-center justify-center text-gray-600 transition-colors shadow-sm w-10"><i className="fas fa-users"></i></button>
          </div>
          <div className="relative mb-4 flex items-center">
            <i className="fas fa-search absolute left-3 text-gray-400"></i>
            <input type="text" placeholder="Search for chats" className="border border-gray-300 rounded-lg py-2 pl-9 pr-3 text-sm w-full outline-none focus:border-orange-500 transition-colors" />
          </div>
          <div className="flex text-[0.85rem] font-bold border-b border-gray-200">
            <button className="flex-1 pb-2 border-b-2 border-orange-500 text-orange-600">All</button>
            <button className="flex-1 pb-2 text-gray-500 hover:text-gray-800 transition-colors">Tutors</button>
            <button className="flex-1 pb-2 text-gray-500 hover:text-gray-800 transition-colors">Teams</button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto w-full custom-scrollbar">
          {[
            { name: 'Dr. Evan Davis', msg: 'Dr. Evan Davis', time: '11:57 PM', unread: 0, active: true },
            { name: 'Dr. Evan Davis', msg: 'Development...', time: '2:53 PM', unread: 3, active: false },
            { name: 'Dr. Evan Davis', msg: 'it Evan...', time: '1:39 PM', unread: 1, active: false },
            { name: 'Alex Johnson', msg: 'so means...', time: '10:08 PM', unread: 3, active: false },
            { name: 'Dr. Evan Davis', msg: 'Last message preview...', time: '12:35 AM', unread: 0, active: false },
          ].map((chat, idx) => (
            <div key={idx} className={`flex items-center gap-3 px-4 py-3.5 cursor-pointer border-b border-gray-50 transition-colors ${chat.active ? 'bg-orange-50 border-l-4 border-l-orange-500 pl-3' : 'hover:bg-gray-50 border-l-4 border-l-transparent pl-3'}`}>
              <div className="relative shrink-0">
                <img src="/assets/avatar.png" className={`w-[40px] h-[40px] rounded-full object-cover bg-gray-200 ${chat.active ? 'ring-2 ring-white' : ''}`} alt="Avatar" />
                {idx === 0 && <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className={`font-bold text-[0.9rem] truncate ${chat.active ? 'text-orange-900' : 'text-dark-text'}`}>{chat.name}</h4>
                <p className="text-[0.75rem] text-gray-500 truncate mt-0.5">{chat.msg !== 'Dr. Evan Davis' ? `Last message preview ${chat.msg}` : 'Last message preview Dr. Evan...'}</p>
              </div>
              <div className="flex flex-col items-end gap-1.5 shrink-0 min-w-[50px]">
                <span className={`text-[0.65rem] font-bold ${chat.active ? 'text-orange-600' : 'text-gray-400'}`}>{chat.time}</span>
                {chat.unread > 0 && <span className="bg-orange-500 text-white text-[0.65rem] font-bold w-[18px] h-[18px] rounded-full flex items-center justify-center shadow-sm">{chat.unread}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* COLUMN 2 - Chat Window */}
      <div className="flex-1 flex flex-col bg-white relative h-full min-w-0">

        {/* Chat Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200 z-10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img src="/assets/avatar.png" className="w-[42px] h-[42px] rounded-full object-cover bg-gray-200 ring-2 ring-gray-50" alt="Dr. Evan" />
            </div>
            <div>
              <h2 className="font-bold text-[1.1rem] leading-tight text-dark-text">Dr. Evan Davis</h2>
              <span className="text-[0.75rem] text-gray-500 font-bold flex items-center gap-1.5 mt-0.5"><span className="w-2 h-2 rounded-full bg-green-500"></span> Online (Visakhapatnam time)</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-500 transition-colors"><i className="fas fa-ellipsis-v"></i></button>
          </div>
        </div>

        {/* Messages Layout Container */}
        <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-6 bg-[#FAFAFA] relative">

          <div className="flex items-end gap-3 w-full max-w-lg">
            <img src="/assets/avatar.png" className="w-8 h-8 rounded-full bg-gray-200 shrink-0 mb-1 ring-1 ring-gray-100" alt="Avatar" />
            <div className="flex flex-col gap-1 w-full">
              <div className="bg-white border border-gray-200/60 text-gray-800 rounded-2xl rounded-bl-none px-4 py-3 text-[0.95rem] shadow-sm font-medium">
                Hello, messages useful to and your same teams?
              </div>
              <span className="text-[0.65rem] text-gray-400 font-bold ml-2 tracking-wide">7:37 PM</span>
            </div>
          </div>

          <div className="flex items-end gap-3 w-full max-w-lg">
            <img src="/assets/avatar.png" className="w-8 h-8 rounded-full bg-gray-200 shrink-0 mb-1 ring-1 ring-gray-100" alt="Avatar" />
            <div className="flex flex-col gap-1 w-full">
              <div className="bg-white border border-gray-200/60 rounded-2xl rounded-bl-none p-3.5 flex items-center gap-4 shadow-sm w-fit max-w-full hover:bg-gray-50 transition-colors cursor-pointer group">
                <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center text-red-500 text-xl"><i className="fas fa-file-pdf"></i></div>
                <div className="flex-1 pr-4">
                  <h5 className="text-[0.85rem] font-bold leading-tight text-dark-text group-hover:text-orange-600 transition-colors">Project_Brief.pdf</h5>
                  <span className="text-xs text-gray-400 font-bold mt-0.5 inline-block">2.4 MB</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-orange-100 group-hover:text-orange-500 transition-colors"><i className="fas fa-download"></i></div>
              </div>
              <span className="text-[0.65rem] text-gray-400 font-bold ml-2 tracking-wide">7:38 PM</span>
            </div>
          </div>

          <div className="flex flex-col items-end gap-1 self-end w-full max-w-lg">
            <span className="text-[0.7rem] text-gray-400 font-bold mr-2 uppercase tracking-wide">Alex</span>
            <div className="bg-orange-500 text-white rounded-2xl rounded-br-none px-4 py-3 text-[0.95rem] shadow-md font-medium">
              Hey lin kero not tutor information?
            </div>
            <span className="text-[0.65rem] text-gray-400 font-bold mr-2 mt-0.5 tracking-wide">7:38 PM</span>
          </div>

          <div className="flex flex-col items-end gap-1 self-end w-full max-w-lg">
            <span className="text-[0.7rem] text-gray-400 font-bold mr-2 uppercase tracking-wide">Alex</span>
            <div className="bg-orange-500 text-white rounded-2xl rounded-br-none px-4 py-3 text-[0.95rem] shadow-md font-medium">
              Or perhaps some timeline estimates?
            </div>
            <span className="text-[0.65rem] text-gray-400 font-bold mr-2 mt-0.5 tracking-wide">8:33 PM</span>
          </div>

          <div className="flex items-end gap-3 w-full max-w-lg mt-auto">
            <div className="flex -ml-1 mb-1">
              <img src="/assets/avatar.png" className="w-6 h-6 rounded-full border-2 border-white -ml-1 shadow-sm" alt="v" style={{ zIndex: 3 }} />
              <img src="/assets/avatar.png" className="w-6 h-6 rounded-full border-2 border-white -ml-2 opacity-80" alt="v" style={{ zIndex: 2 }} />
              <img src="/assets/avatar.png" className="w-6 h-6 rounded-full border-2 border-white -ml-2 opacity-50" alt="v" style={{ zIndex: 1 }} />
            </div>
            <div className="bg-gray-100 rounded-full px-3 py-1.5 mb-1.5 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-pulse"></span>
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></span>
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></span>
            </div>
            <span className="text-[0.7rem] text-gray-400 font-bold italic mb-1.5">Dr. Davis is typing</span>
          </div>
        </div>

        {/* Message Input container */}
        <div className="p-4 bg-white border-t border-gray-200 shrink-0">
          <div className="flex items-center gap-2 bg-gray-50/80 border border-gray-200 rounded-full pr-2 pl-4 py-1.5 focus-within:border-orange-400 focus-within:bg-white focus-within:shadow-sm transition-all">
            <button className="text-gray-400 hover:text-orange-500 transition-colors p-2 rounded-full hover:bg-orange-50"><i className="fas fa-smile text-lg"></i></button>
            <button className="text-gray-400 hover:text-orange-500 transition-colors p-2 rounded-full hover:bg-orange-50"><i className="fas fa-paperclip text-lg"></i></button>
            <input type="text" placeholder="Type a message..." className="flex-1 bg-transparent border-none outline-none text-[0.95rem] font-medium px-2 py-2 w-full text-dark-text placeholder:font-medium placeholder:text-gray-400" />
            <button className="bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-full px-5 py-2 text-sm shadow-sm transition-transform hover:-translate-y-0.5 ml-1 flex items-center gap-2">Send <i className="fas fa-paper-plane text-[0.7rem]"></i></button>
          </div>
        </div>
      </div>

      {/* COLUMN 3 - Contact Profile Panel */}
      <div className="w-[280px] flex flex-col border-l border-gray-200 bg-white shrink-0 overflow-y-auto custom-scrollbar">
        <div className="flex flex-col items-center text-center px-4 py-10 border-b border-gray-100 bg-gray-50/50">
          <div className="relative mb-5 inline-block">
            <img src="/assets/avatar.png" className="w-[90px] h-[90px] rounded-full object-cover shadow-sm bg-gray-200 ring-4 ring-white" alt="Dr. Evan" />
            <div className="absolute bottom-1.5 right-1.5 w-5 h-5 bg-green-500 border-[3px] border-white rounded-full shadow-sm"></div>
          </div>
          <h3 className="font-bold text-[1.2rem] text-dark-text">Dr. Evan Davis</h3>
          <p className="text-[0.8rem] text-gray-500 font-bold mt-1 uppercase tracking-wide">Frontend Development Tutor</p>
        </div>

        <div className="px-6 py-6 border-b border-gray-100">
          <h4 className="text-[0.7rem] font-extrabold text-gray-400 uppercase tracking-widest mb-3">Course</h4>
          <div className="border border-border-soft bg-white rounded-lg p-3 text-center transition-colors shadow-sm">
            <p className="text-[0.85rem] font-bold text-dark-text">Advanced React & Next.js</p>
          </div>
        </div>

        <div className="px-6 py-6">
          <h4 className="text-[0.7rem] font-extrabold text-gray-400 uppercase tracking-widest mb-3">Quick action buttons</h4>
          <div className="flex gap-2">
            <button className="flex-1 border border-gray-300 hover:bg-gray-50 text-dark-text rounded-lg px-2 py-2.5 text-[0.8rem] font-bold shadow-sm transition-colors flex items-center justify-center gap-1.5">
              <i className="fas fa-external-link-alt text-gray-400"></i> View Course
            </button>
            <button className="flex-1 bg-orange-600 hover:bg-orange-700 text-white rounded-lg px-2 py-2.5 text-[0.8rem] font-bold shadow-sm transition-colors flex items-center justify-center gap-1.5">
              <i className="fas fa-question-circle"></i> Ask Doubt
            </button>
          </div>
        </div>

        {/* Attachment / Files panel stub */}
        <div className="px-6 py-0 mt-2">
          <h4 className="text-[0.7rem] font-extrabold text-gray-400 uppercase tracking-widest mb-3">Shared Files (12)</h4>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer border border-transparent hover:border-gray-100">
              <div className="w-8 h-8 rounded bg-red-50 flex items-center justify-center text-red-500"><i className="fas fa-file-pdf"></i></div>
              <div className="flex-1 overflow-hidden">
                <p className="text-[0.8rem] font-bold text-dark-text truncate">Project_Brief.pdf</p>
                <p className="text-[0.65rem] font-bold text-gray-400">Oct 26 · 2.4 MB</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer border border-transparent hover:border-gray-100">
              <div className="w-8 h-8 rounded bg-blue-50 flex items-center justify-center text-blue-500"><i className="fas fa-file-word"></i></div>
              <div className="flex-1 overflow-hidden">
                <p className="text-[0.8rem] font-bold text-dark-text truncate">Requirements.docx</p>
                <p className="text-[0.65rem] font-bold text-gray-400">Oct 25 · 1.1 MB</p>
              </div>
            </div>
          </div>
          <button className="w-full text-center text-orange-600 font-bold text-xs mt-3 hover:underline">View All Files</button>
        </div>
      </div>
    </div>
  );
}

// --- MyCourses ---

export function MyCourses() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [sortOption, setSortOption] = useState<{ id: string, label: string }>({ id: 'all', label: 'All Courses' });
  const [sortOpen, setSortOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filters = ['All', 'Cohorts', 'On-demand', 'Workshops', 'Completed'];
  const sortOptions = [
    { id: 'all', label: 'All Courses' },
    { id: 'enrolled', label: 'Enrolled' },
    { id: 'not-enrolled', label: 'Not Enrolled' },
    { id: 'coming-soon', label: 'Coming Soon' },
  ];

  // Helper
  const isComingSoon = (c: MyCoursesData) => c.tag.toLowerCase().includes('upcoming');
  const isEnrolled = (c: MyCoursesData) => c.btnText.toLowerCase().includes('resume') || c.tag.toLowerCase().includes('ongoing');
  const isNotEnrolled = (c: MyCoursesData) => c.btnText.toLowerCase().includes('start') || (c.btnText.toLowerCase().includes('view') && !isComingSoon(c));

  const filteredCourses = useMemo(() => {
    return INITIAL_COURSES_DATA.filter(c => {
      // Search
      if (searchQuery && !c.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;

      // Pill Filter
      if (activeFilter.toLowerCase() !== 'all') {
        const filterLower = activeFilter.toLowerCase();
        const tagLower = c.tag.toLowerCase();

        if (activeFilter === 'Completed') {
          if (c.progress < 100) return false;
        } else {
          // Match if tag contains filter or filter contains tag (handles Cohort vs Cohorts)
          if (!tagLower.includes(filterLower) && !filterLower.includes(tagLower)) return false;
        }
      }

      // Sort / Status Filter
      if (sortOption.id === 'enrolled' && !isEnrolled(c)) return false;
      if (sortOption.id === 'not-enrolled' && !isNotEnrolled(c)) return false;
      if (sortOption.id === 'coming-soon' && !isComingSoon(c)) return false;

      return true;
    });
  }, [searchQuery, activeFilter, sortOption]);

  // Click outside to close dropdown
  useEffect(() => {
    const handleOutsideClick = () => setSortOpen(false);
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, []);

  return (
    <div className="animate-fade-in relative z-0 pb-16">
      {/* Search Bar */}
      <div className="mb-6 relative max-w-sm">
        <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-text"></i>
        <input
          type="text"
          placeholder="Search courses..."
          className="w-full bg-white border border-border-soft rounded-full py-2.5 pl-10 pr-4 text-sm font-medium focus:outline-none focus:border-orange-primary"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="flex justify-between items-start mb-6">
        <div>
          <p className="text-gray-text mt-1 font-medium">Manage and continue your learning</p>
        </div>
        <div className="bg-gray-200 text-dark-text py-1 px-4 rounded-full text-sm font-bold">
          5 Active Courses
        </div>
      </div>

      <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
        <div className="flex gap-3">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`py-2 px-5 rounded-full text-sm font-semibold transition-colors border ${activeFilter === f ? 'bg-dark-text text-white border-dark-text' : 'bg-white text-gray-text border-border-soft hover:bg-gray-50'}`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 relative">
          <span className="text-sm text-gray-text font-medium">Sort</span>
          <div
            onClick={(e) => { e.stopPropagation(); setSortOpen(!sortOpen); }}
            className="flex items-center gap-3 bg-white px-4 py-2 rounded-lg cursor-pointer border border-border-soft min-w-[140px]"
          >
            <span className="font-semibold text-sm">{sortOption.label}</span>
            <i className="fas fa-chevron-down text-[0.7rem] ml-auto"></i>
          </div>

          {sortOpen && (
            <div className="absolute top-12 right-0 bg-white border border-border-soft rounded-lg shadow-lg w-[160px] z-50 flex flex-col overflow-hidden">
              {sortOptions.map(opt => (
                <button
                  key={opt.id}
                  onClick={(e) => { e.stopPropagation(); setSortOption(opt); setSortOpen(false); }}
                  className={`py-3 px-4 text-left border-none text-sm font-semibold cursor-pointer border-b border-border-soft last:border-0 hover:bg-gray-50 ${sortOption.id === opt.id ? 'text-orange-primary' : 'text-dark-text'}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_320px] gap-8">
        <div>
          <h3 className="text-xl font-bold mb-5">Continue Learning</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
            {/* Demo horizontal cards - usually linked to enrolled */}
            {['Python for Data Science', 'UI/UX Masterclass'].map((title, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-5 shadow-sm border border-border-soft flex flex-col">
                <p className="text-xs text-orange-primary font-bold mb-2">Course label</p>
                <h4 className="text-lg font-bold mb-4">{title}</h4>
                <div className="h-[120px] rounded-lg bg-cover bg-center mb-4" style={{ backgroundImage: `url('/assets/${idx === 0 ? 'python.png' : 'uiux.png'}')` }}></div>
                <div className="h-[8px] bg-gray-200 rounded-full w-full mb-2"><div className="h-full bg-[#10B981] rounded-full w-[75%]"></div></div>
                <div className="flex justify-between text-xs font-bold mb-2"><span>Completion %</span><span>75%</span></div>
                <p className="text-orange-primary text-xs font-bold">Due soon</p>
                <button className="w-full mt-4 bg-orange-primary text-white py-2 rounded-lg font-bold hover:shadow-md transition-shadow">Resume Learning</button>
              </div>
            ))}
          </div>

          <h3 className="text-xl font-bold mb-5">All Courses Grid</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map(course => (
              <div key={course.id} className="bg-white rounded-2xl p-5 shadow-sm border border-border-soft flex flex-col min-h-[250px] justify-between transition-transform hover:-translate-y-1">
                <div>
                  <div className="flex justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg border border-border-soft bg-center bg-contain bg-no-repeat" style={{ backgroundImage: `url('${course.icon}')` }}></div>
                    <i className="fas fa-ellipsis-v text-gray-text cursor-pointer hover:text-dark-text p-2"></i>
                  </div>
                  <h4 className="font-bold text-[1.05rem] mb-2 leading-tight">{course.title}</h4>
                  <p className="text-[0.8rem] text-gray-text leading-relaxed font-medium mb-4">{course.desc}</p>
                </div>
                <div>
                  <div className="h-[6px] bg-gray-200 rounded-full w-full mb-3"><div className={`h-full bg-[#10B981] rounded-full w-[${course.progress}%]`}></div></div>
                  <p className="text-[0.7rem] text-gray-text mb-3">{course.lastAccess}</p>
                  <div className="flex justify-between items-center">
                    <span className={`text-[0.75rem] font-bold px-2 py-1 rounded bg-gray-100 text-gray-700 ${course.tagStyle || ''}`}>{course.tag}</span>
                    <button className={`${course.btnStyle === 'transparent' ? 'bg-transparent border border-orange-primary text-orange-primary' : 'bg-orange-primary text-white border-none'} py-1.5 px-4 text-xs font-bold rounded hover:opacity-90`}>{course.btnText}</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-border-soft mb-6">
            <h3 className="text-lg font-bold mb-6">Learning Summary</h3>
            <div className="flex justify-between mb-4"><span className="text-gray-text text-sm font-medium">Total courses</span><span className="text-2xl font-bold font-sans">11</span></div>
            <div className="flex justify-between mb-4"><span className="text-gray-text text-sm font-medium">Completed courses</span><span className="text-2xl font-bold font-sans">36</span></div>
            <p className="text-sm text-gray-text font-semibold mt-4 mb-2">Average progress</p>
            <div className="flex items-end gap-1 h-[60px] opacity-80">
              <div className="flex-1 rounded-t-sm bg-gray-200 h-[40%]"></div>
              <div className="flex-1 rounded-t-sm bg-dark-teal h-[60%]"></div>
              <div className="flex-1 rounded-t-sm bg-gray-200 h-[30%]"></div>
              <div className="flex-1 rounded-t-sm bg-dark-teal h-[80%]"></div>
              <div className="flex-1 rounded-t-sm bg-gray-200 h-[50%]"></div>
              <div className="flex-1 rounded-t-sm bg-gray-200 h-[90%]"></div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-border-soft">
            <h3 className="text-lg font-bold mb-5">Recommended Next Course</h3>
            <div className="flex gap-4 mb-4">
              <img src="/assets/recommended.png" alt="Recommended" className="w-[70px] h-[70px] rounded-lg object-cover" />
              <div>
                <h4 className="font-bold text-md leading-tight mb-1">Advanced AI Patterns</h4>
                <span className="text-[0.65rem] font-bold bg-orange-soft text-orange-primary px-2 py-0.5 rounded">Cohort</span>
              </div>
            </div>
            <p className="text-sm text-gray-text mb-5 font-medium leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.</p>
            <button className="w-full bg-orange-primary text-white font-bold py-2.5 rounded-lg hover:shadow-md">Resume Learning</button>
          </div>
        </aside>
      </div>
    </div>
  );
}

// --- Settings ---

export function Settings() {
  const [fullName, setFullName] = useState('Alex Johnson');
  const [email, setEmail] = useState('alex.johnson@example.com');
  const [phone, setPhone] = useState('+1 (555) 123-4567');
  const [skills, setSkills] = useState(['Frontend', 'React', 'UI/UX']);
  const [newSkill, setNewSkill] = useState('');
  const [notifications, setNotifications] = useState([true, true, true, true, true]);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [twoFactor, setTwoFactor] = useState(true);
  const [language, setLanguage] = useState('English');

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };

  const handleAddSkill = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && newSkill.trim()) {
      if (!skills.includes(newSkill.trim())) {
        setSkills([...skills, newSkill.trim()]);
      }
      setNewSkill('');
    }
  };

  const toggleNotification = (idx: number) => {
    const newNotes = [...notifications];
    newNotes[idx] = !newNotes[idx];
    setNotifications(newNotes);
  };

  return (
    <div className="animate-fade-in pb-16">
      {/* Page Header */}
      <div className="mb-8">
        <p className="text-gray-500 mt-1 font-medium text-[0.9rem]">Manage your account and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* COLUMN 1 — Profile & Skills */}
        <div className="flex flex-col gap-6">
          {/* Card 1 — Profile Settings */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
            <label className="block text-[0.7rem] text-gray-400 font-extrabold uppercase tracking-widest mb-6 px-0.5">Profile Settings</label>
            
            <div className="flex flex-col md:flex-row gap-6 mb-6">
              <div className="flex flex-col items-center flex-shrink-0">
                <div className="relative group">
                  <img src="/assets/avatar.png" alt="Alex" className="w-[80px] h-[80px] rounded-full object-cover border-4 border-gray-50 shadow-sm" />
                  <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    <i className="fas fa-camera text-white"></i>
                  </div>
                </div>
                <button className="bg-gray-800 text-white text-[0.65rem] font-bold rounded-lg px-3 py-1.5 mt-3 hover:bg-black transition-colors uppercase tracking-wider">Change</button>
              </div>

              <div className="flex flex-col gap-4 flex-1">
                <div>
                  <label className="block text-[0.7rem] text-gray-500 font-bold mb-1.5 px-0.5">Full Name</label>
                  <input 
                    type="text" 
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium focus:border-orange-primary outline-none transition-all shadow-sm" 
                  />
                </div>
                <div>
                  <label className="block text-[0.7rem] text-gray-500 font-bold mb-1.5 px-0.5">Email Address</label>
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium focus:border-orange-primary outline-none transition-all shadow-sm" 
                  />
                </div>
                <div>
                  <label className="block text-[0.7rem] text-gray-500 font-bold mb-1.5 px-0.5">Phone Number</label>
                  <input 
                    type="text" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium focus:border-orange-primary outline-none transition-all shadow-sm" 
                  />
                </div>
              </div>
            </div>
            
            <button className="w-full bg-orange-600 hover:bg-orange-700 text-white font-extrabold rounded-xl py-3.5 text-sm transition-all transform hover:-translate-y-0.5 shadow-md flex items-center justify-center gap-2">
              <i className="fas fa-save text-xs opacity-70"></i> Save Changes
            </button>
          </div>

          {/* Card 2 — Learning Preferences */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
            <label className="block text-[0.7rem] text-gray-400 font-extrabold uppercase tracking-widest mb-4 px-0.5">Learning Preferences</label>
            <div className="flex flex-wrap gap-2 mb-5">
              {skills.map(skill => (
                <span key={skill} className="bg-gray-100 text-gray-700 text-[0.7rem] font-bold rounded-full px-4 py-1.5 flex items-center gap-2 border border-gray-200 group hover:border-orange-primary/30 transition-colors">
                  {skill}
                  <i 
                    onClick={() => removeSkill(skill)}
                    className="fas fa-times text-gray-400 hover:text-red-500 cursor-pointer text-[0.6rem] transition-colors"
                  ></i>
                </span>
              ))}
            </div>
            <div className="relative group">
              <input 
                type="text"
                placeholder="Add new skill..."
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={handleAddSkill}
                className="w-full border border-gray-200 rounded-xl px-10 py-3 text-sm font-medium focus:border-orange-primary outline-none transition-all shadow-inner bg-gray-50 group-hover:bg-white"
              />
              <i className="fas fa-plus absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 text-xs group-hover:text-orange-primary transition-colors"></i>
            </div>
          </div>
        </div>

        {/* COLUMN 2 — Notifications & System */}
        <div className="flex flex-col gap-6">
          {/* Card 1 — Notifications */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
            <label className="block text-[0.7rem] text-gray-400 font-extrabold uppercase tracking-widest mb-6 px-0.5">Notifications</label>
            <div className="space-y-5">
              {SETTINGS_NOTIFICATION_LABELS.map((label, idx) => (
                <div key={idx} className="flex items-center justify-between group">
                  <span className="text-[0.85rem] font-bold text-gray-600 group-hover:text-dark-text transition-colors">{label}</span>
                  <div 
                    onClick={() => toggleNotification(idx)}
                    className={`relative inline-flex h-6 w-11 cursor-pointer rounded-full transition-colors border-2 shadow-inner ${notifications[idx] ? 'bg-orange-600 border-orange-600' : 'bg-gray-200 border-gray-200'}`}
                  >
                    <span className={`absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white shadow-md transform transition-transform ${notifications[idx] ? 'translate-x-5' : 'translate-x-0'}`}></span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card 2 — System Preferences */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
            <label className="block text-[0.7rem] text-gray-400 font-extrabold uppercase tracking-widest mb-6 px-0.5">System Preferences</label>
            
            <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-50">
              <span className="text-[0.85rem] font-bold text-gray-600">Theme mode</span>
              <div className="bg-gray-100 p-1.5 rounded-2xl flex items-center gap-1 shadow-inner">
                <button 
                  onClick={() => setTheme('light')}
                  className={`flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-[0.7rem] font-extrabold transition-all ${theme === 'light' ? 'bg-white text-dark-text shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                >
                   <i className="fas fa-sun text-[0.6rem]"></i> Light
                </button>
                <button 
                  onClick={() => setTheme('dark')}
                  className={`flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-[0.7rem] font-extrabold transition-all ${theme === 'dark' ? 'bg-gray-800 text-white shadow-md' : 'text-gray-400 hover:text-gray-600'}`}
                >
                   <i className="fas fa-moon text-[0.6rem]"></i> Dark
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[0.7rem] text-gray-500 font-bold mb-2.5 px-0.5">Language</label>
              <div className="relative group">
                <select 
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full h-11 border border-gray-200 rounded-xl px-4 py-1 text-sm font-medium bg-white appearance-none cursor-pointer focus:border-orange-primary outline-none transition-all shadow-sm"
                >
                  <option>English</option>
                  <option>Spanish</option>
                  <option>French</option>
                  <option>German</option>
                </select>
                <i className="fas fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 text-xs pointer-events-none group-hover:text-orange-primary transition-colors"></i>
              </div>
            </div>
          </div>
        </div>

        {/* COLUMN 3 — Security & Account */}
        <div className="flex flex-col gap-6">
          {/* Card 1 — Security */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
            <label className="block text-[0.7rem] text-gray-400 font-extrabold uppercase tracking-widest mb-6 px-0.5">Security</label>
            
            <button className="w-full bg-[#4A7C7C] hover:bg-[#3D6B6B] text-white font-extrabold rounded-xl py-3 text-sm mb-6 transition-all shadow-sm">
              Change Password
            </button>

            <div className="flex items-center justify-between mb-8 pb-8 border-b border-gray-50">
              <span className="text-[0.85rem] font-bold text-gray-600 leading-tight">Two-Factor Authentication</span>
              <div 
                onClick={() => setTwoFactor(!twoFactor)}
                className={`relative inline-flex h-6 w-11 cursor-pointer rounded-full transition-colors border-2 shadow-inner ${twoFactor ? 'bg-orange-600 border-orange-600' : 'bg-gray-200 border-gray-200'}`}
              >
                <span className={`absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white shadow-md transform transition-transform ${twoFactor ? 'translate-x-5' : 'translate-x-0'}`}></span>
              </div>
            </div>

            <div>
              <label className="block text-[0.85rem] font-extrabold text-dark-text mb-1 px-1">Active Sessions</label>
              <p className="text-[0.65rem] text-gray-400 font-bold uppercase tracking-widest mb-5 px-1 leading-none">Device + Browser</p>
              
              <div className="space-y-4">
                {[
                  { device: 'MacBook Pro - Chrome', status: 'Active Now' },
                  { device: 'iPhone 15 - Safari', status: '2 hours ago' }
                ].map((session, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-transparent hover:border-gray-200 transition-all group">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-gray-400 shadow-sm">
                        <i className={`fas ${session.device.includes('MacBook') ? 'fa-laptop' : 'fa-mobile-alt'} text-xs`}></i>
                      </div>
                      <div>
                        <p className="text-[0.75rem] font-extrabold text-dark-text">{session.device}</p>
                        <p className="text-[0.65rem] text-green-500 font-bold">{session.status}</p>
                      </div>
                    </div>
                    <span className="text-[0.7rem] font-bold text-orange-600 hover:underline cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity">Logout</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2 — Danger Zone */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
            <label className="block text-[0.7rem] text-gray-400 font-extrabold uppercase tracking-widest mb-6 px-0.5">Account Actions</label>
            
            <div className="grid grid-cols-2 gap-3 mb-6">
              <a href="https://learn.ottobon.in" className="border border-gray-200 rounded-xl py-2.5 text-[0.75rem] font-extrabold text-gray-600 hover:bg-gray-50 hover:text-dark-text transition-all text-center">Logout</a>
              <button className="border border-gray-200 rounded-xl py-2.5 text-[0.75rem] font-extrabold text-gray-600 hover:bg-gray-50 hover:text-dark-text transition-all">Reset All</button>
            </div>

            <div className="bg-red-50 border border-red-100 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-2">
                 <i className="fas fa-exclamation-triangle text-orange-500 text-xs"></i>
                 <span className="text-[0.65rem] font-extrabold text-orange-600 uppercase tracking-widest">Danger Zone</span>
              </div>
              <p className="text-[0.7rem] text-gray-500 font-medium leading-relaxed mb-4">
                Deleting your account will remove all progress and certificates permanently.
              </p>
              <button className="w-full bg-orange-600 hover:bg-orange-700 text-white font-extrabold rounded-xl py-3 text-[0.8rem] transition-all shadow-md">
                Delete Account
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}




