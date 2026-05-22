import { BrowserRouter, Routes, Route, useLocation } from 'react-router';
import { Header } from './components/header';
import { HomePage } from './pages/home-page';
import { LoginPage } from './pages/login-page';
import { SignupPage } from './pages/signup-page';
import { EditorPage } from './pages/editor-page';

function AppContent() {
  const location = useLocation();
  const isEditorPage = location.pathname === '/editor';

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden">
      {!isEditorPage && <Header />}
      <div className={!isEditorPage ? 'pt-16' : ''}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/editor" element={<EditorPage />} />
        </Routes>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}