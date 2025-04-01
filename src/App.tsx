import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./components/theme/ThemeProvider";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/auth/ProtectedRoute";

// Pages
import Index from "./pages/Index";
import TopicsPage from "./pages/TopicsPage";
import TopicDetailPage from "./pages/TopicDetailPage";
import CourseContentPage from "./pages/CourseContentPage";
import AboutPage from "./pages/AboutPage";
import ApiDocsPage from "./pages/ApiDocsPage";
import NotFound from "./pages/NotFound";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProfilePage from "./pages/ProfilePage";
import UnauthorizedPage from "./pages/UnauthorizedPage";
import DSAProblemListPage from "./pages/DSAProblemListPage";
import DSAProblemDetailPage from "./pages/DSAProblemDetailPage";
import DSAProblemSolutionPage from "./pages/DSAProblemSolutionPage";
import CourseManagementPage from './pages/CourseManagementPage';

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <AuthProvider>
          <Router>
            <Toaster />
            <Sonner />
            <Routes>
              {/* Public routes */}
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/api-docs" element={<ApiDocsPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/unauthorized" element={<UnauthorizedPage />} />
              <Route path="/topics" element={<TopicsPage />} />
              <Route path="/topics/:id" element={<TopicDetailPage />} />
              <Route path="/course/:id" element={<CourseContentPage />} />
              <Route path="/course/:id/:moduleIndex/:lessonIndex" element={<CourseContentPage />} />
              
              {/* DSA Problem Routes */}
              <Route path="/problems" element={<DSAProblemListPage />} />
              <Route path="/problems/:id" element={<DSAProblemDetailPage />} />
              <Route path="/problems/:id/solution/:step" element={<DSAProblemSolutionPage />} />
              
              {/* Protected routes - require authentication */}
              <Route element={<ProtectedRoute />}>
                <Route path="/profile" element={<ProfilePage />} />
              </Route>
              
              {/* Admin-only routes */}
              <Route element={<ProtectedRoute requiredRole="admin" />}>
                {/* Add admin-specific routes here */}
              </Route>
              
              {/* Instructor routes */}
              <Route element={<ProtectedRoute requiredRole={["admin", "instructor"]} />}>
                {/* Add instructor-specific routes here */}
              </Route>
              
              {/* Course Management routes */}
              <Route element={<ProtectedRoute requiredRole="admin" />}>
                <Route path="/course-management/:id" element={<CourseManagementPage />} />
              </Route>
              
              {/* Catch all route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Router>
        </AuthProvider>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
