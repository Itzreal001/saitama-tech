import { useState, useEffect } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

interface PasswordStrength {
  score: number;
  label: string;
  color: string;
  tips: string[];
}

export default function ToolPasswordChecker() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState<PasswordStrength | null>(null);

  useEffect(() => {
    if (!password) {
      setStrength(null);
      return;
    }

    const score = calculatePasswordStrength(password);
    setStrength(score);
  }, [password]);

  const calculatePasswordStrength = (pwd: string): PasswordStrength => {
    let score = 0;
    const tips: string[] = [];

    // Length checks
    if (pwd.length >= 8) score += 1;
    if (pwd.length >= 12) score += 1;
    if (pwd.length >= 16) score += 1;

    // Character variety checks
    if (/[a-z]/.test(pwd)) score += 1;
    else tips.push("Add lowercase letters");

    if (/[A-Z]/.test(pwd)) score += 1;
    else tips.push("Add uppercase letters");

    if (/[0-9]/.test(pwd)) score += 1;
    else tips.push("Add numbers");

    if (/[^a-zA-Z0-9]/.test(pwd)) score += 1;
    else tips.push("Add special characters (!@#$%^&*)");

    // Check for common patterns
    if (!/(.)\1{2,}/.test(pwd)) score += 1;
    else tips.push("Avoid repeating characters");

    if (pwd.length < 8) {
      tips.unshift("Password is too short (minimum 8 characters)");
    }

    // Determine label and color
    let label = "";
    let color = "";

    if (score <= 2) {
      label = "Very Weak";
      color = "text-red-500";
    } else if (score <= 4) {
      label = "Weak";
      color = "text-orange-500";
    } else if (score <= 6) {
      label = "Fair";
      color = "text-yellow-500";
    } else if (score <= 8) {
      label = "Strong";
      color = "text-lime-500";
    } else {
      label = "Very Strong";
      color = "text-green-500";
    }

    return {
      score: Math.min(score, 10),
      label,
      color,
      tips,
    };
  };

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
          <Button
            onClick={() => setLocation("/home")}
            variant="outline"
            className="text-xs md:text-sm uppercase font-bold"
          >
            Back to Dashboard
          </Button>
        </div>
      </header>

      {/* Red Divider */}
      <div className="h-1 w-screen bg-primary -mx-[calc((100vw-100%)/2)]" />

      {/* Main Content */}
      <main className="flex-1 py-12 md:py-16">
        <div className="container max-w-4xl">
          {/* Title */}
          <section className="mb-12 md:mb-16">
            <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-4">
              Password Checker
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Real-time password strength analysis. Free to use, unlimited checks.
            </p>
          </section>

          {/* Red Divider */}
          <div className="h-1 w-full bg-primary mb-12 md:mb-16" />

          {/* Main Content */}
          <div className="space-y-12">
            {/* Input Section */}
            <div className="bg-card border border-border p-8 md:p-12">
              <h2 className="text-2xl md:text-3xl font-bold uppercase mb-8 text-primary">
                Enter Password
              </h2>

              <div className="space-y-4">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Type your password here..."
                  className="w-full px-6 py-4 bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all text-lg"
                />

                <p className="text-sm text-muted-foreground">
                  Your password is analyzed locally and never sent to any server.
                </p>
              </div>
            </div>

            {/* Results Section */}
            {strength && (
              <div className="space-y-8">
                {/* Strength Meter */}
                <div className="bg-card border border-border p-8 md:p-12">
                  <h3 className="text-xl md:text-2xl font-bold uppercase mb-6 text-primary">
                    Strength Analysis
                  </h3>

                  <div className="space-y-6">
                    {/* Score Display */}
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-base md:text-lg font-bold uppercase">Strength Score</span>
                        <span className={`text-3xl md:text-4xl font-bold ${strength.color}`}>
                          {strength.score}/10
                        </span>
                      </div>

                      {/* Progress Bar */}
                      <div className="w-full h-2 bg-border">
                        <div
                          className={`h-full transition-all ${strength.color.replace('text-', 'bg-')}`}
                          style={{ width: `${(strength.score / 10) * 100}%` }}
                        />
                      </div>
                    </div>

                    {/* Strength Label */}
                    <div>
                      <p className="text-sm text-muted-foreground uppercase font-bold mb-2">Status</p>
                      <p className={`text-2xl md:text-3xl font-bold uppercase ${strength.color}`}>
                        {strength.label}
                      </p>
                    </div>

                    {/* Character Count */}
                    <div>
                      <p className="text-sm text-muted-foreground uppercase font-bold mb-2">Length</p>
                      <p className="text-lg font-bold">
                        {password.length} characters
                        {password.length < 8 && (
                          <span className="text-red-500 ml-2">(minimum 8 recommended)</span>
                        )}
                      </p>
                    </div>

                    {/* Character Types */}
                    <div>
                      <p className="text-sm text-muted-foreground uppercase font-bold mb-3">Character Types</p>
                      <div className="grid grid-cols-2 gap-3">
                        <div className={`flex items-center gap-2 ${/[a-z]/.test(password) ? 'text-green-500' : 'text-muted-foreground'}`}>
                          <span className="text-lg">{/[a-z]/.test(password) ? '✓' : '✗'}</span>
                          <span className="text-sm uppercase font-bold">Lowercase (a-z)</span>
                        </div>
                        <div className={`flex items-center gap-2 ${/[A-Z]/.test(password) ? 'text-green-500' : 'text-muted-foreground'}`}>
                          <span className="text-lg">{/[A-Z]/.test(password) ? '✓' : '✗'}</span>
                          <span className="text-sm uppercase font-bold">Uppercase (A-Z)</span>
                        </div>
                        <div className={`flex items-center gap-2 ${/[0-9]/.test(password) ? 'text-green-500' : 'text-muted-foreground'}`}>
                          <span className="text-lg">{/[0-9]/.test(password) ? '✓' : '✗'}</span>
                          <span className="text-sm uppercase font-bold">Numbers (0-9)</span>
                        </div>
                        <div className={`flex items-center gap-2 ${/[^a-zA-Z0-9]/.test(password) ? 'text-green-500' : 'text-muted-foreground'}`}>
                          <span className="text-lg">{/[^a-zA-Z0-9]/.test(password) ? '✓' : '✗'}</span>
                          <span className="text-sm uppercase font-bold">Special (!@#$)</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Improvement Tips */}
                {strength.tips.length > 0 && (
                  <div className="bg-card border border-border p-8 md:p-12">
                    <h3 className="text-xl md:text-2xl font-bold uppercase mb-6 text-primary">
                      Improvement Tips
                    </h3>

                    <ul className="space-y-3">
                      {strength.tips.map((tip, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className="text-primary font-bold text-lg mt-1">→</span>
                          <span className="text-base md:text-lg">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Best Practices */}
                <div className="bg-card border border-border p-8 md:p-12">
                  <h3 className="text-xl md:text-2xl font-bold uppercase mb-6 text-primary">
                    Best Practices
                  </h3>

                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-bold text-lg mt-1">→</span>
                      <span className="text-base md:text-lg">Use at least 12 characters for maximum security</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-bold text-lg mt-1">→</span>
                      <span className="text-base md:text-lg">Mix uppercase, lowercase, numbers, and special characters</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-bold text-lg mt-1">→</span>
                      <span className="text-base md:text-lg">Avoid dictionary words and personal information</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-bold text-lg mt-1">→</span>
                      <span className="text-base md:text-lg">Use unique passwords for different accounts</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-bold text-lg mt-1">→</span>
                      <span className="text-base md:text-lg">Consider using a password manager</span>
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
