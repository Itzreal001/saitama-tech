import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { getLoginUrl } from "@/const";
import { useLocation } from "wouter";
import { useEffect } from "react";

export default function Landing() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (isAuthenticated) {
      setLocation("/home");
    }
  }, [isAuthenticated, setLocation]);

  const handleLogin = () => {
    window.location.href = getLoginUrl();
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Header Navigation */}
      <header className="border-b border-border py-6 md:py-8">
        <div className="container flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="text-2xl md:text-3xl font-bold uppercase tracking-tighter">
              SAITAMA<span className="text-primary">TECH</span>
            </div>
          </div>
          <nav className="flex gap-4 md:gap-8">
            <button
              onClick={handleLogin}
              className="text-sm md:text-base uppercase font-bold tracking-wide hover:text-primary transition-colors"
            >
              Sign In
            </button>
            <button
              onClick={handleLogin}
              className="px-4 md:px-6 py-2 bg-primary text-primary-foreground text-sm md:text-base uppercase font-bold tracking-wide hover:opacity-90 transition-opacity"
            >
              Get Started
            </button>
          </nav>
        </div>
      </header>

      {/* Red Divider */}
      <div className="h-1 w-screen bg-primary -mx-[calc((100vw-100%)/2)]" />

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center py-12 md:py-24">
        <div className="container max-w-4xl text-center">
          <h1 className="text-6xl md:text-8xl font-bold uppercase tracking-tighter mb-6 md:mb-8">
            Industrial AI
            <br />
            <span className="text-primary">Productivity</span>
          </h1>

          <p className="text-lg md:text-2xl mb-12 md:mb-16 text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A suite of raw, powerful AI tools designed for professionals who demand efficiency without compromise. No fluff. Just results.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center mb-16 md:mb-24">
            <button
              onClick={handleLogin}
              className="px-8 md:px-12 py-4 md:py-6 bg-primary text-primary-foreground text-base md:text-lg uppercase font-bold tracking-wider hover:opacity-90 transition-all active:scale-95"
            >
              Start Free
            </button>
            <button
              onClick={handleLogin}
              className="px-8 md:px-12 py-4 md:py-6 border-2 border-foreground text-foreground text-base md:text-lg uppercase font-bold tracking-wider hover:bg-foreground hover:text-background transition-all active:scale-95"
            >
              View Docs
            </button>
          </div>

          {/* Red Divider */}
          <div className="h-1 w-full bg-primary mb-16 md:mb-24" />

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {/* Feature 1 */}
            <div className="text-left">
              <h3 className="text-2xl md:text-3xl font-bold uppercase mb-4 text-primary">
                README GENERATOR
              </h3>
              <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
                Transform repository details into polished, professional README files. Powered by advanced LLM technology.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="text-left">
              <h3 className="text-2xl md:text-3xl font-bold uppercase mb-4 text-primary">
                RESUME BUILDER
              </h3>
              <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
                Generate compelling resumes and cover letters that stand out. AI-crafted for maximum impact.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="text-left">
              <h3 className="text-2xl md:text-3xl font-bold uppercase mb-4 text-primary">
                BIRTHDAY MESSAGES
              </h3>
              <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
                Create personalized, heartfelt birthday messages in seconds. Perfect for every occasion.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="text-left">
              <h3 className="text-2xl md:text-3xl font-bold uppercase mb-4 text-primary">
                PASSWORD CHECKER
              </h3>
              <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
                Real-time password strength analysis with actionable security recommendations.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="text-left">
              <h3 className="text-2xl md:text-3xl font-bold uppercase mb-4 text-primary">
                MARKDOWN EDITOR
              </h3>
              <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
                Live preview markdown editor with powerful export capabilities.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="text-left">
              <h3 className="text-2xl md:text-3xl font-bold uppercase mb-4 text-primary">
                FREEMIUM MODEL
              </h3>
              <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
                Start free with 100 monthly credits. Upgrade for unlimited access and premium features.
              </p>
            </div>
          </div>

          {/* Red Divider */}
          <div className="h-1 w-full bg-primary my-16 md:my-24" />

          {/* Pricing Preview */}
          <div className="mb-16 md:mb-24">
            <h2 className="text-4xl md:text-5xl font-bold uppercase mb-12 tracking-tighter">
              Simple Pricing
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {/* Free Tier */}
              <div className="bg-card border border-border p-8 md:p-12">
                <h3 className="text-2xl font-bold uppercase mb-4">Free</h3>
                <div className="text-4xl font-bold mb-6">100<span className="text-lg text-muted-foreground">/mo</span></div>
                <p className="text-muted-foreground mb-8">Credits per month</p>
                <ul className="space-y-3 text-left mb-8">
                  <li className="text-sm">✓ All tools included</li>
                  <li className="text-sm">✓ Basic support</li>
                  <li className="text-sm">✓ Export to TXT</li>
                </ul>
                <button
                  onClick={handleLogin}
                  className="w-full px-6 py-3 border border-foreground text-foreground uppercase font-bold text-sm tracking-wide hover:bg-foreground hover:text-background transition-all"
                >
                  Get Started
                </button>
              </div>

              {/* Pro Tier */}
              <div className="bg-primary text-primary-foreground border-2 border-primary p-8 md:p-12 relative">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary px-4 py-1">
                  <span className="text-xs font-bold uppercase tracking-wider">POPULAR</span>
                </div>
                <h3 className="text-2xl font-bold uppercase mb-4">Pro</h3>
                <div className="text-4xl font-bold mb-6">$9.99<span className="text-lg opacity-80">/mo</span></div>
                <p className="opacity-90 mb-8">500 credits per month</p>
                <ul className="space-y-3 text-left mb-8">
                  <li className="text-sm">✓ All tools included</li>
                  <li className="text-sm">✓ Priority support</li>
                  <li className="text-sm">✓ Export to PDF & DOCX</li>
                  <li className="text-sm">✓ Reduced credit costs</li>
                </ul>
                <button
                  onClick={handleLogin}
                  className="w-full px-6 py-3 bg-background text-foreground uppercase font-bold text-sm tracking-wide hover:opacity-90 transition-opacity"
                >
                  Upgrade to Pro
                </button>
              </div>

              {/* Enterprise Tier */}
              <div className="bg-card border border-border p-8 md:p-12">
                <h3 className="text-2xl font-bold uppercase mb-4">Enterprise</h3>
                <div className="text-4xl font-bold mb-6">Custom</div>
                <p className="text-muted-foreground mb-8">Unlimited credits</p>
                <ul className="space-y-3 text-left mb-8">
                  <li className="text-sm">✓ All tools included</li>
                  <li className="text-sm">✓ 24/7 support</li>
                  <li className="text-sm">✓ All export formats</li>
                  <li className="text-sm">✓ API access</li>
                </ul>
                <button
                  onClick={handleLogin}
                  className="w-full px-6 py-3 border border-foreground text-foreground uppercase font-bold text-sm tracking-wide hover:bg-foreground hover:text-background transition-all"
                >
                  Contact Sales
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-6 md:py-8 mt-auto">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-muted-foreground">
            © 2026 SaitamaTech. Industrial AI for professionals.
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-sm uppercase font-bold hover:text-primary transition-colors">
              Privacy
            </a>
            <a href="#" className="text-sm uppercase font-bold hover:text-primary transition-colors">
              Terms
            </a>
            <a href="#" className="text-sm uppercase font-bold hover:text-primary transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
