import { Routes, Route } from 'react-router-dom';
import Achievements from './pages/Achievements';
import SkillAssessment from './pages/SkillAssessment';
import Login from './pages/Login';
import TrainingProgramDetail from './pages/TrainingProgramDetail';
import ProgressTracker from './pages/ProgressTracker';
import SignUp from './pages/SignUp';
import DrillDetail from './pages/DrillDetail';
import Home from './pages/Home';
import SkillLibrary from './pages/SkillLibrary';
import TrainingPrograms from './pages/TrainingPrograms';
import UserDashboard from './pages/UserDashboard';
import DailyChallenge from './pages/DailyChallenge';
import Bookmarks from './pages/Bookmarks';
import TrainingSchedule from './pages/TrainingSchedule';

function App() {
  return (
      <Routes>
        <Route path="/achievements" element={<Achievements />} />
        <Route path="/assessment" element={<SkillAssessment />} />
        <Route path="/login" element={<Login />} />
        <Route path="/programs/:id" element={<TrainingProgramDetail />} />
        <Route path="/progress" element={<ProgressTracker />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/skills/:id" element={<DrillDetail />} />
        <Route path="/" element={<Home />} />
        <Route path="/skills" element={<SkillLibrary />} />
        <Route path="/programs" element={<TrainingPrograms />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/challenges" element={<DailyChallenge />} />
        <Route path="/bookmarks" element={<Bookmarks />} />
        <Route path="/schedule" element={<TrainingSchedule />} />
      </Routes>
  );
}

export default App;
