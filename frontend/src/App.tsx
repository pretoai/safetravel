import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/hooks/use-auth";
import { BetaProvider } from './context/BetaContext';
import { ProtectedRoute } from "@/lib/protected-route";
import AuthPage from "@/pages/auth-page";
import Home from "@/pages/Home";
import Dashboard from "@/pages/Dashboard";
import EnhancedDashboard from "@/pages/EnhancedDashboard";
import SearchResults from "@/pages/SearchResults";
import DestinationDetail from "@/pages/DestinationDetail";
import FeedbackPage from "@/pages/Feedback";
import HowItWorks from "@/pages/HowItWorks";
import About from "@/pages/About";
import Profile from "@/pages/Profile";
import ProfileSettings from "@/pages/ProfileSettings";
import SavedItems from "@/pages/SavedItems";
import EnhancedForums from "@/pages/EnhancedForums";
import ForumCategory from "@/pages/ForumCategory";
import ForumPost from "@/pages/ForumPost";
import ForumNewPost from "@/pages/ForumNewPost";
import SafetyAlerts from "@/pages/SafetyAlerts";
import NotFound from "@/pages/not-found";
import Privacy from "@/pages/Privacy";
import Terms from "@/pages/Terms";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileNavigation from "@/components/layout/MobileNavigation";
import WaitlistForm from './components/WaitlistForm';
import BetaAccessVerifier from './components/BetaAccessVerifier';

function AppRouter() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/search/:query" element={<SearchResults />} />
        <Route path="/destination/:id" element={<DestinationDetail />} />
        <Route path="/feedback" element={<FeedbackPage />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/about" element={<About />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        
        {/* Forum Routes - Public */}
        <Route path="/forums" element={<EnhancedForums />} />
        <Route path="/forums/category/:slug" element={<ForumCategory />} />
        <Route path="/forums/post/:id" element={<ForumPost />} />
        
        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            // <ProtectedRoute>
              <Dashboard />
            // </ProtectedRoute>
          }
        />
        <Route
          path="/enhanced-dashboard"
          element={
            <ProtectedRoute>
              <EnhancedDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile/settings"
          element={
            <ProtectedRoute>
              <ProfileSettings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/saved"
          element={
            <ProtectedRoute>
              <SavedItems />
            </ProtectedRoute>
          }
        />
        <Route
          path="/forums/new-post"
          element={
            <ProtectedRoute>
              <ForumNewPost />
            </ProtectedRoute>
          }
        />
        <Route
          path="/safety-alerts"
          element={
            <ProtectedRoute>
              <SafetyAlerts />
            </ProtectedRoute>
          }
        />
        
        {/* Public routes */}
        <Route path="/waitlist" element={<WaitlistForm />} />
        <Route path="/verify-beta" element={<BetaAccessVerifier />} />
        
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

function App() {
  return (
    <BetaProvider>
      <AuthProvider>
        <>
          {/* <Header /> */}
          <main className="min-h-screen bg-[#f5f5f7]">
            <AppRouter />
          </main>
          {/* <Footer /> */}
          <MobileNavigation />
          <Toaster />
        </>
      </AuthProvider>
    </BetaProvider>
  );
}

export default App;
