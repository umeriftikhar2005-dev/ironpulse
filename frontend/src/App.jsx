import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './layouts/DashboardLayout';

import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import WorkoutPlanner from './pages/WorkoutPlanner';
import ExerciseLibrary from './pages/ExerciseLibrary';
import TrackRecord from './pages/TrackRecord';
import Progress from './pages/Progress';
import DietPlan from './pages/DietPlan';
import NutritionTracker from './pages/NutritionTracker';
import Supplements from './pages/Supplements';
import MedicalGuidance from './pages/MedicalGuidance';
import Articles from './pages/Articles';
import ArticleDetail from './pages/ArticleDetail';
import ArticleEditor from './pages/ArticleEditor';
import ProfileSettings from './pages/ProfileSettings';
import HelpFAQ from './pages/HelpFAQ';
import AICoach from './pages/AICoach';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Routes>
      {/* Public pages */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Logged in, but the fitness profile is not filled in yet */}
      <Route
        path="/onboarding"
        element={
          <ProtectedRoute requireProfile={false}>
            <Onboarding />
          </ProtectedRoute>
        }
      />

      {/* App pages with the sidebar */}
      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/workouts" element={<WorkoutPlanner />} />
        <Route path="/exercises" element={<ExerciseLibrary />} />
        <Route path="/track-record" element={<TrackRecord />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/diet-plan" element={<DietPlan />} />
        <Route path="/nutrition" element={<NutritionTracker />} />
        <Route path="/supplements" element={<Supplements />} />
        <Route path="/medical" element={<MedicalGuidance />} />
        <Route path="/articles" element={<Articles />} />
        <Route path="/articles/new" element={<ArticleEditor />} />
        <Route path="/articles/:id" element={<ArticleDetail />} />
        <Route path="/articles/:id/edit" element={<ArticleEditor />} />
        <Route path="/settings" element={<ProfileSettings />} />
        <Route path="/help" element={<HelpFAQ />} />
        <Route path="/coach" element={<AICoach />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
