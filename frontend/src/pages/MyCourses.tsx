import { useState, useMemo, useEffect } from 'react';

type CourseData = {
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

const INITIAL_COURSES: CourseData[] = [
  { id: 1, title: 'JavaScript Deep Dive', desc: 'Advanced patterns and architecture for modern JS apps.', tag: 'Cohort', progress: 75, lastAccess: 'Last accessed 9 hours ago', icon: '/assets/js.png', btnText: 'Resume' },
  { id: 2, title: 'SQL Fundamentals', desc: 'Building robust database foundations for scalable applications.', tag: 'On-demand', progress: 60, lastAccess: 'Last accessed 9 hours ago', icon: '/assets/sql.png', btnText: 'Start' },
  { id: 3, title: 'Intro to HTML/CSS', desc: 'Mastering the basics of web structure and styling.', tag: 'Workshop', progress: 20, lastAccess: 'Last accessed 9 hours ago', icon: '/assets/html5.png', btnText: 'View', btnStyle: 'transparent', btnColor: 'text-orange-primary border-orange-primary' },
  { id: 4, title: 'AI Project Cohort', desc: 'Build AI Chatbot - Full-Stack App with modern technologies.', tag: 'Cohort', progress: 65, lastAccess: 'Last accessed 1 day ago', icon: '/assets/js.png', btnText: 'Resume' },
  { id: 5, title: 'Career Planning Workshop', desc: 'Strategy for landing your dream role in tech.', tag: 'Workshop', progress: 0, lastAccess: 'Not started yet', icon: '/assets/recommended.png', btnText: 'Start' },
  { id: 6, title: 'Data Science FinTech', desc: 'Analyze financial data and build prediction models.', tag: 'Cohort', progress: 45, lastAccess: 'Last accessed 2 days ago', icon: '/assets/python.png', btnText: 'Resume' },
  { id: 7, title: 'UI/UX Masterclass', desc: 'Master modern design principles and user experience research.', tag: 'Workshop', progress: 85, lastAccess: 'Last accessed 3 hours ago', icon: '/assets/uiux.png', btnText: 'View', tagStyle: 'text-[#10B981] bg-[#ECFDF5]', btnStyle: 'transparent', btnColor: 'text-orange-primary border-orange-primary' },
  { id: 8, title: 'Intro to HTML/CSS', desc: 'Semantic web and accessibility best practices.', tag: 'Upcoming', progress: 10, lastAccess: 'Last accessed 9 hours ago', icon: '/assets/html5.png', btnText: 'View', tagStyle: 'text-blue-600 bg-blue-50', btnStyle: 'transparent', btnColor: 'text-orange-primary border-orange-primary' },
];

export default function MyCourses() {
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
  const isComingSoon = (c: CourseData) => c.tag.toLowerCase().includes('upcoming');
  const isEnrolled = (c: CourseData) => c.btnText.toLowerCase().includes('resume') || c.tag.toLowerCase().includes('ongoing');
  const isNotEnrolled = (c: CourseData) => c.btnText.toLowerCase().includes('start') || (c.btnText.toLowerCase().includes('view') && !isComingSoon(c));

  const filteredCourses = useMemo(() => {
    return INITIAL_COURSES.filter(c => {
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
