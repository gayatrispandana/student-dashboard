export default function Cohorts() {
  return (
    <div className="animate-fade-in relative z-0 pb-16">
      {/* Page Header */}
      <div className="mb-8">
        <p className="text-gray-500 mt-1 font-medium">Collaborate, build, and learn with your team</p>
        <p className="text-sm text-gray-400 mt-2 font-bold">3 Active Cohorts | 1 Completed</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_280px] gap-8">
        {/* LEFT MAIN COLUMN */}
        <div className="flex flex-col gap-8">

          {/* 1. Active Cohort section */}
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

          {/* 2. Team & Collaboration section */}
          <section>
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <i className="fas fa-hands-helping text-blue-500"></i> Team & Collaboration
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

              {/* Card 1 - Team Members List */}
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

              {/* Card 2 - Upcoming Sessions */}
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

              {/* Card 3 - Deadlines */}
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

          {/* 3. All Cohorts section */}
          <section>
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <i className="fas fa-folder-open text-orange-primary"></i> All Cohorts
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

              {/* Cards */}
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

        {/* RIGHT SIDEBAR COLUMN */}
        <div className="sticky top-24 self-start">
          <div className="bg-white rounded-xl shadow-sm p-5 border border-border-soft">
            <h3 className="text-[1.1rem] font-bold mb-8 flex items-center gap-2 text-center justify-center text-dark-text">
              <i className="fas fa-chart-bar text-orange-primary"></i> Cohort Leaderboard
            </h3>

            <div className="flex items-end justify-center gap-3 h-[180px] pb-4">
              {/* Rank 2 - Left */}
              <div className="flex flex-col items-center w-20">
                <div className="w-[36px] h-[36px] rounded-full bg-gray-100 flex items-center justify-center text-gray-400 mb-2 z-10 shadow-sm border-2 border-white"><i className="fas fa-medal"></i></div>
                <div className="text-xs font-bold mb-1 text-gray-text">#2</div>
                <div className="w-full bg-gray-50 border border-t-2 border-gray-300 rounded-t-xl h-[80px] flex flex-col items-center pt-3 shadow-inner">
                  <span className="text-[0.55rem] uppercase tracking-wide font-bold text-center leading-tight mb-1 px-1 text-dark-text">Code Masters</span>
                  <span className="text-[0.65rem] font-extrabold text-gray-text">+4500</span>
                </div>
              </div>

              {/* Rank 1 - Center */}
              <div className="flex flex-col items-center w-24">
                <div className="w-[48px] h-[48px] rounded-full bg-[#FEF3C7] flex items-center justify-center text-[#D97706] mb-2 z-10 shadow-md border-2 border-white text-xl"><i className="fas fa-crown"></i></div>
                <div className="text-sm font-bold text-orange-600 mb-1">#1</div>
                <div className="w-full bg-orange-50 border border-t-2 border-orange-400 rounded-t-xl h-[110px] flex flex-col items-center pt-4 shadow-inner">
                  <span className="text-[0.6rem] uppercase tracking-wide font-extrabold text-center leading-tight mb-1 text-orange-900">Innovators</span>
                  <span className="text-[0.75rem] font-extrabold text-orange-600">+5600</span>
                </div>
              </div>

              {/* Rank 3 - Right */}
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

      {/* Floating Feedback Button */}
      <button className="fixed bottom-6 right-6 bg-dark-text hover:bg-black shadow-xl text-white rounded-xl px-5 py-3 text-sm font-bold transition-transform hover:-translate-y-1 z-50 flex items-center gap-2">
        <i className="fas fa-comment-dots text-orange-primary text-lg"></i> Feedback
      </button>
    </div>
  );
}
