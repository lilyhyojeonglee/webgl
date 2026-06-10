import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { HeroSection } from "@/components/HeroSection";
import { FeaturePanel } from "@/components/FeaturePanel";
import { useEffect } from "react";

const queryClient = new QueryClient();

function Portfolio() {
  useEffect(() => {
    // Force dark mode
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col w-full selection:bg-primary/30">
      <main className="flex-1 w-full">
        <HeroSection />
        <FeaturePanel />
      </main>
      <footer className="w-full py-8 border-t border-border bg-card text-center text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} Design Engineer Portfolio. Built for EliseAI.</p>
      </footer>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Portfolio} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;