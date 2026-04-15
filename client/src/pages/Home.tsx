import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { getLoginUrl } from "@/const";
import { useLocation } from "wouter";
import { useEffect } from "react";
import { trpc } from "@/lib/trpc";

/**
 * Home page - Authenticated dashboard for SaitamaTech
 * Shows tool navigation, usage stats, and subscription tier
 */
export default function Home() {
  const { user, isAuthenticated, loading } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      setLocation("/");
    }
  }, [isAuthenticated, loading, setLocation]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin text-4xl mb-4">⚙</div>
          <p className="text-lg uppercase font-bold tracking-wide">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Header */}
      <header className="border-b border-border py-6 md:py-8">
        <div className="container flex items-center justify-between">
          <div className="text-2xl md:text-3xl font-bold uppercase tracking-tighter">
            SAITAMA<span className="text-primary">TECH</span>
          </div>
          <div className="flex items-center gap-4 md:gap-8">
            <span className="text-sm md:text-base uppercase font-bold">
              {user?.name || user?.email || "User"}
            </span>
            <Button
              onClick={() => setLocation("/profile")}
              variant="outline"
              className="text-xs md:text-sm uppercase font-bold"
            >
              Profile
            </Button>
          </div>
        </div>
      </header>

      {/* Red Divider */}
      <div className="h-1 w-screen bg-primary -mx-[calc((100vw-100%)/2)]" />

      {/* Main Content */}
      <main className="flex-1 py-12 md:py-16">
        <div className="container">
          {/* Welcome Section */}
          <section className="mb-16 md:mb-24">
            <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-6">
              Welcome Back
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
              Select a tool below to get started. Your credits are waiting.
            </p>
          </section>

          {/* Red Divider */}
          <div className="h-1 w-full bg-primary mb-16 md:mb-24" />

          {/* Credits & Subscription Info */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-16 md:mb-24">
            {/* Credits Card */}
            <div className="bg-card border border-border p-8 md:p-12">
              <h3 className="text-xl md:text-2xl font-bold uppercase mb-4 text-primary">
                Credits Balance
              </h3>
              <div className="text-5xl md:text-6xl font-bold mb-4">100</div>
              <p className="text-muted-foreground mb-6">Credits available this month</p>
              <Button
                onClick={() => setLocation("/upgrade")}
                className="w-full bg-primary text-primary-foreground uppercase font-bold"
              >
                Buy More Credits
              </Button>
            </div>

            {/* Subscription Card */}
            <div className="bg-card border border-border p-8 md:p-12">
              <h3 className="text-xl md:text-2xl font-bold uppercase mb-4 text-primary">
                Current Plan
              </h3>
              <div className="text-5xl md:text-6xl font-bold mb-4 uppercase">Free</div>
              <p className="text-muted-foreground mb-6">100 credits per month</p>
              <Button
                onClick={() => setLocation("/upgrade")}
                variant="outline"
                className="w-full uppercase font-bold"
              >
                Upgrade to Pro
              </Button>
            </div>
          </section>

          {/* Red Divider */}
          <div className="h-1 w-full bg-primary mb-16 md:mb-24" />

          {/* Tools Grid */}
          <section>
            <h2 className="text-4xl md:text-5xl font-bold uppercase mb-12 tracking-tighter">
              AI Tools
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {/* README Generator */}
              <div className="bg-card border border-border p-8 md:p-12 hover:border-primary transition-colors cursor-pointer group">
                <h3 className="text-2xl md:text-3xl font-bold uppercase mb-4 group-hover:text-primary transition-colors">
                  README
                </h3>
                <p className="text-muted-foreground mb-6 text-sm md:text-base">
                  Generate professional README files for your GitHub repositories.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs md:text-sm font-bold uppercase text-primary">10 credits</span>
                  <Button
                    onClick={() => setLocation("/tools/readme-generator")}
                    className="bg-primary text-primary-foreground uppercase font-bold text-xs md:text-sm"
                  >
                    Launch
                  </Button>
                </div>
              </div>

              {/* Resume Builder */}
              <div className="bg-card border border-border p-8 md:p-12 hover:border-primary transition-colors cursor-pointer group">
                <h3 className="text-2xl md:text-3xl font-bold uppercase mb-4 group-hover:text-primary transition-colors">
                  Resume
                </h3>
                <p className="text-muted-foreground mb-6 text-sm md:text-base">
                  Create compelling resumes and cover letters that stand out.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs md:text-sm font-bold uppercase text-primary">20 credits</span>
                  <Button
                    onClick={() => setLocation("/tools/resume-builder")}
                    className="bg-primary text-primary-foreground uppercase font-bold text-xs md:text-sm"
                  >
                    Launch
                  </Button>
                </div>
              </div>

              {/* Birthday Message */}
              <div className="bg-card border border-border p-8 md:p-12 hover:border-primary transition-colors cursor-pointer group">
                <h3 className="text-2xl md:text-3xl font-bold uppercase mb-4 group-hover:text-primary transition-colors">
                  Birthday
                </h3>
                <p className="text-muted-foreground mb-6 text-sm md:text-base">
                  Generate personalized birthday messages in seconds.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs md:text-sm font-bold uppercase text-primary">5 credits</span>
                  <Button
                    onClick={() => setLocation("/tools/birthday-message")}
                    className="bg-primary text-primary-foreground uppercase font-bold text-xs md:text-sm"
                  >
                    Launch
                  </Button>
                </div>
              </div>

              {/* Password Checker */}
              <div className="bg-card border border-border p-8 md:p-12 hover:border-primary transition-colors cursor-pointer group">
                <h3 className="text-2xl md:text-3xl font-bold uppercase mb-4 group-hover:text-primary transition-colors">
                  Password
                </h3>
                <p className="text-muted-foreground mb-6 text-sm md:text-base">
                  Real-time password strength analysis and security recommendations.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs md:text-sm font-bold uppercase text-primary">Free</span>
                  <Button
                    onClick={() => setLocation("/tools/password-checker")}
                    className="bg-primary text-primary-foreground uppercase font-bold text-xs md:text-sm"
                  >
                    Launch
                  </Button>
                </div>
              </div>

              {/* Markdown Editor */}
              <div className="bg-card border border-border p-8 md:p-12 hover:border-primary transition-colors cursor-pointer group">
                <h3 className="text-2xl md:text-3xl font-bold uppercase mb-4 group-hover:text-primary transition-colors">
                  Markdown
                </h3>
                <p className="text-muted-foreground mb-6 text-sm md:text-base">
                  Live preview markdown editor with powerful export capabilities.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs md:text-sm font-bold uppercase text-primary">Free</span>
                  <Button
                    onClick={() => setLocation("/tools/markdown-editor")}
                    className="bg-primary text-primary-foreground uppercase font-bold text-xs md:text-sm"
                  >
                    Launch
                  </Button>
                </div>
              </div>

              {/* Coming Soon */}
              <div className="bg-card border border-border p-8 md:p-12 opacity-50">
                <h3 className="text-2xl md:text-3xl font-bold uppercase mb-4 text-muted-foreground">
                  More Tools
                </h3>
                <p className="text-muted-foreground mb-6 text-sm md:text-base">
                  Additional AI tools coming soon. Stay tuned!
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs md:text-sm font-bold uppercase text-muted-foreground">TBA</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
