type TableDataRow = { rank: string; rankClass: string; name: string; score: string; progress: number | null; progressText?: string; isCurrentUser: boolean; opacity: number; nameColor: string; };

export default function Leaderboard() {
  const tableData: TableDataRow[] = [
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
