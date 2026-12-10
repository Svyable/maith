import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SeoManager } from "@/components/SeoManager";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation, Link } from "react-router-dom";
import { lazy, Suspense } from "react";
import { useProfile } from "@/hooks/useProfile";
import { useAuth } from "@/hooks/useAuth";
import { LocaleProvider } from "@/contexts/LocaleContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { IS_PAGES_COMPARISON, guestAuthRepository } from "@/config/comparison";
import { APP_PATHS, LEARN_ROUTE_PATTERNS, REFERENCE_ROUTE_PATTERNS } from "@/config/site-navigation";
import Index from "./pages/Index";

const Auth = lazy(() => import("./pages/Auth"));
const Profile = lazy(() => import("./pages/Profile"));
const Leaderboard = lazy(() => import("./pages/Leaderboard"));
const Thinkers = lazy(() => import("./pages/Thinkers"));
const Glossary = lazy(() => import("./pages/Glossary"));
const Formulas = lazy(() => import("./pages/Formulas"));
const FormulaDetail = lazy(() => import("./pages/FormulaDetail"));
const GlossaryDetail = lazy(() => import("./pages/GlossaryDetail"));
const ThinkerDetail = lazy(() => import("./pages/ThinkerDetail"));
const Vault = lazy(() => import("./pages/Vault"));
const Bonafides = lazy(() => import("./pages/Bonafides"));
const Learn = lazy(() => import("./pages/Learn"));
const Frontier = lazy(() => import("./pages/Frontier"));
const Onboarding = lazy(() => import("./pages/Onboarding"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

function OnboardingGuard({ children }: { children: React.ReactNode }) {
  const { user, loading: authLoading } = useAuth();
  const { needsOnboarding, loading: profileLoading } = useProfile();
  const location = useLocation();

  if (authLoading || profileLoading) return <div className="min-h-screen bg-background" />;

  if (
    user
    && needsOnboarding
    && location.pathname !== APP_PATHS.onboarding
    && location.pathname !== APP_PATHS.auth
  ) {
    return <Navigate to={APP_PATHS.onboarding} replace />;
  }

  return <>{children}</>;
}

function ComparisonUnavailable() {
  return (
    <main className="mx-auto max-w-lg p-8 text-foreground">
      <h1 className="text-2xl font-bold">Guest comparison</h1>
      <p className="my-4">Accounts, saved progress and the leaderboard are disabled in this isolated preview. Quizzes and reference material are available without an account.</p>
      <Link className="underline" to={APP_PATHS.home}>Return to mAIth</Link>
    </main>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider repository={IS_PAGES_COMPARISON ? guestAuthRepository : undefined}>
      <LocaleProvider>
        <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          {IS_PAGES_COMPARISON && <div role="status" className="relative z-50 bg-secondary text-secondary-foreground text-center text-xs px-3 py-2">GitHub Pages comparison · Guest mode · Progress is not saved to production</div>}
          <SeoManager />
          <Suspense fallback={<div className="min-h-screen bg-background" />}>
            <OnboardingGuard>
              <Routes>
                <Route path={APP_PATHS.home} element={<Index />} />
                <Route path={APP_PATHS.auth} element={IS_PAGES_COMPARISON ? <ComparisonUnavailable /> : <Auth />} />
                <Route path={APP_PATHS.onboarding} element={IS_PAGES_COMPARISON ? <ComparisonUnavailable /> : <Onboarding />} />
                <Route path={APP_PATHS.profile} element={IS_PAGES_COMPARISON ? <ComparisonUnavailable /> : <Profile />} />
                <Route path={APP_PATHS.leaderboard} element={IS_PAGES_COMPARISON ? <ComparisonUnavailable /> : <Leaderboard />} />
                <Route path={APP_PATHS.thinkers} element={<Thinkers />} />
                <Route path={REFERENCE_ROUTE_PATTERNS.thinker} element={<ThinkerDetail />} />
                <Route path={APP_PATHS.glossary} element={<Glossary />} />
                <Route path={REFERENCE_ROUTE_PATTERNS.glossary} element={<GlossaryDetail />} />
                <Route path={APP_PATHS.formulas} element={<Formulas />} />
                <Route path={REFERENCE_ROUTE_PATTERNS.formula} element={<FormulaDetail />} />
                <Route path={APP_PATHS.vault} element={<Vault />} />
                <Route path={APP_PATHS.bonafides} element={<Bonafides />} />
                <Route path={APP_PATHS.learn} element={<Learn />} />
                <Route path={APP_PATHS.frontier} element={<Frontier />} />
                <Route path={LEARN_ROUTE_PATTERNS.field} element={<Learn />} />
                <Route path={LEARN_ROUTE_PATTERNS.topic} element={<Learn />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </OnboardingGuard>
          </Suspense>
        </BrowserRouter>
        </TooltipProvider>
      </LocaleProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
