import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import Deratisation from "./pages/Deratisation";
import Desinsectisation from "./pages/Desinsectisation";
import Professionnels from "./pages/Professionnels";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Auth from "./pages/Auth";
import ResetPassword from "./pages/ResetPassword";
import Admin from "./pages/Admin";
import ZoneIntervention from "./pages/ZoneIntervention";
import DepartmentPage from "./pages/DepartmentPage";
import CityPage from "./pages/CityPage";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/ScrollToTop";
import GlobalStructuredData from "./components/GlobalStructuredData";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <GlobalStructuredData />
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/zone-intervention" element={<ZoneIntervention />} />
          <Route path="/zone-intervention/:deptSlug" element={<DepartmentPage />} />
          <Route path="/zone-intervention/:deptSlug/:citySlug" element={<CityPage />} />
          <Route path="/services/deratisation" element={<Deratisation />} />
          <Route path="/services/desinsectisation" element={<Desinsectisation />} />
          <Route path="/pro" element={<Professionnels />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/blog" element={<Navigate to="/admin" replace />} />
          <Route path="/contact" element={<Contact />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
