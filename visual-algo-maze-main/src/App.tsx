import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import Index from "./pages/Index";
import Array from "./pages/Array";
import Stack from "./pages/Stack";
import Queue from "./pages/Queue";
import LinkedList from "./pages/LinkedList";
import BinaryTree from "./pages/BinaryTree";
import Graph from "./pages/Graph";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="flex">
          <Navigation />
          <main className="flex-1 lg:pt-0 pt-16">
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/array" element={<Array />} />
              <Route path="/stack" element={<Stack />} />
              <Route path="/queue" element={<Queue />} />
              <Route path="/linkedlist" element={<LinkedList />} />
              <Route path="/tree" element={<BinaryTree />} />
              <Route path="/graph" element={<Graph />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
