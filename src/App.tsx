import { BrowserRouter, HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Match } from './activities/Match';
import { Categorize } from './activities/Categorize';
import { Say } from './activities/Say';
import { Garden } from './components/Garden';
import { ProfilePicker } from './components/ProfilePicker';
import { TherapistPanel } from './components/TherapistPanel';
import { Farm } from './pages/Farm';
import { GardenZone } from './pages/GardenZone';
import { MainMenu } from './pages/MainMenu';
import { PlaySelect } from './pages/PlaySelect';
import { Reports } from './pages/Reports';
import { SessionEnd } from './pages/SessionEnd';
import { SettingsPage } from './pages/SettingsPage';
import { useAppStore } from './store/useAppStore';

function AppShell() {
  const simpleMode = useAppStore((s) => s.settings.simpleMode);

  return (
    <div className={`app-root ${simpleMode ? 'is-simple' : ''}`}>
      <Routes>
        <Route path="/" element={<ProfilePicker />} />
        <Route path="/menu" element={<MainMenu />} />
        <Route path="/play" element={<PlaySelect />} />
        <Route path="/play/match" element={<Match />} />
        <Route path="/play/categorize" element={<Categorize />} />
        <Route path="/play/say" element={<Say />} />
        <Route path="/session-end" element={<SessionEnd />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/garden" element={<Garden />} />
        <Route path="/garden/farm" element={<Farm />} />
        <Route path="/garden/zone/:category" element={<GardenZone />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/therapist" element={<TherapistPanel />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

const useHashRouter = import.meta.env.BASE_URL !== '/';

export default function App() {
  const Router = useHashRouter ? HashRouter : BrowserRouter;
  return (
    <Router>
      <AppShell />
    </Router>
  );
}
