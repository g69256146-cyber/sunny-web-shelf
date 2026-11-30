import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ResearchProjects from "./pages/ResearchProjects";
import ACP from "./pages/ACP";
import Index from "./pages/Index";
import About from "./pages/About";
import Outputs from "./pages/Outputs";
import Team from "./pages/Team";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ResearchProjects />} />
          <Route path="/mathru" element={<Index />} />
          <Route path="/mathru/about" element={<About />} />
          <Route path="/mathru/outputs" element={<Outputs />} />
          <Route path="/mathru/team" element={<Team />} />
          <Route path="/mathru/contact" element={<Contact />} />
          <Route path="/acp" element={<ACP />} />
          <Route path="/about" element={<Navigate to="/mathru/about" replace />} />
          <Route path="/outputs" element={<Navigate to="/mathru/outputs" replace />} />
          <Route path="/team" element={<Navigate to="/mathru/team" replace />} />
          <Route path="/contact" element={<Navigate to="/mathru/contact" replace />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
