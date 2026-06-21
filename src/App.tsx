import { BrowserRouter, Route, Routes } from "react-router-dom";
import { DefaultProviders } from "./components/providers/default.tsx";

// Layout
import AppLayout from "./components/layout/AppLayout.tsx";

// Public pages
import Index from "./pages/Index.tsx";
import AboutPage from "./pages/about/page.tsx";
import ContactPage from "./pages/contact/page.tsx";
import NotFound from "./pages/NotFound.tsx";
import AuthCallback from "./pages/auth/Callback.tsx";

// Auth pages
import LoginPage from "./pages/auth/login/page.tsx";
import SignupPage from "./pages/auth/signup/page.tsx";
import ForgotPasswordPage from "./pages/auth/forgot-password/page.tsx";

// App pages (inside sidebar layout)
import DashboardPage from "./pages/dashboard/page.tsx";
import ChatPage from "./pages/chat/page.tsx";
import ProjectsPage from "./pages/projects/page.tsx";
import SettingsPage from "./pages/settings/page.tsx";
import ProfilePage from "./pages/profile/page.tsx";

export default function App() {
  return (
    <DefaultProviders>
      <BrowserRouter>
        <Routes>
          {/* Auth callback — must be outside all layouts */}
          <Route path="/auth/callback" element={<AuthCallback />} />

          {/* Public pages */}
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />

          {/* App pages — sidebar layout */}
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </DefaultProviders>
  );
}
