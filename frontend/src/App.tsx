import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './layouts/Layout';
import { 
  Dashboard, 
  MyCourses, 
  Leaderboard, 
  Cohorts, 
  Messages, 
  Certificates, 
  Analysis, 
  Feedback, 
  Settings 
} from './pages';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="my-courses" element={<MyCourses />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          <Route path="cohorts" element={<Cohorts />} />
          <Route path="messages" element={<Messages />} />
          <Route path="certificates" element={<Certificates />} />
          <Route path="analysis" element={<Analysis />} />
          <Route path="feedback" element={<Feedback />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
