import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";

export default function Upgrade() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [selectedPlan, setSelectedPlan] = useState<"pro" | "enterprise" | null>(null);
  const [creditAmount, setCreditAmount] = useState(100);

  const notifyUpgradeMutation = trpc.notifications.notifyUpgrade.useMutation();

  const handlePlanUpgrade = async (plan: "pro" | "enterprise") => {
    setSelectedPlan(plan);
    // TODO: Integrate with payment processor (Stripe)
    // For now, just show a success message
    await notifyUpgradeMutation.mutateAsync({
      fromPlan: "Free",
      toPlan: plan === "pro" ? "Pro" : "Enterprise",
    });
    alert(`Upgrade to ${plan} initiated! Payment integration coming soon.`);
  };

  const handleBuyCredits = async () => {
    // TODO: Integrate with payment processor
    alert(`Purchase ${creditAmount} credits initiated! Payment integration coming soon.`);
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
        <div className="container max-w-6xl">
          {/* Title */}
          <section className="mb-12 md:mb-16">
            <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-4">
              Upgrade Plan
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Choose a plan that fits your needs. Unlock more credits and features.
            </p>
          </section>

          {/* Red Divider */}
          <div className="h-1 w-full bg-primary mb-12 md:mb-16" />

          {/* Plans Grid */}
          <section className="mb-16 md:mb-24">
            <h2 className="text-3xl md:text-4xl font-bold uppercase mb-12 text-primary">
              Subscription Plans
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {/* Free Plan */}
              <div className="bg-card border border-border p-8 md:p-12 relative">
                <div className="absolute top-6 right-6 bg-primary text-primary-foreground px-3 py-1 text-xs font-bold uppercase">
                  Current
                </div>

                <h3 className="text-2xl md:text-3xl font-bold uppercase mb-2">Free</h3>
                <p className="text-muted-foreground mb-8">Perfect for getting started</p>

                <div className="mb-8">
                  <p className="text-4xl md:text-5xl font-bold">$0</p>
                  <p className="text-muted-foreground text-sm mt-2">per month</p>
                </div>

                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span>100 credits per month</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span>All AI tools</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span>Unlimited utilities</span>
                  </li>
                </ul>

                <Button
                  disabled
                  variant="outline"
                  className="w-full uppercase font-bold"
                >
                  Current Plan
                </Button>
              </div>

              {/* Pro Plan */}
              <div className="bg-card border-2 border-primary p-8 md:p-12 relative transform md:scale-105">
                <div className="absolute top-6 right-6 bg-primary text-primary-foreground px-3 py-1 text-xs font-bold uppercase">
                  Popular
                </div>

                <h3 className="text-2xl md:text-3xl font-bold uppercase mb-2">Pro</h3>
                <p className="text-muted-foreground mb-8">For power users</p>

                <div className="mb-8">
                  <p className="text-4xl md:text-5xl font-bold">$9</p>
                  <p className="text-muted-foreground text-sm mt-2">per month</p>
                </div>

                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span>500 credits per month</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span>Priority support</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span>Advanced analytics</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span>API access</span>
                  </li>
                </ul>

                <Button
                  onClick={() => handlePlanUpgrade("pro")}
                  className="w-full bg-primary text-primary-foreground uppercase font-bold"
                >
                  Upgrade to Pro
                </Button>
              </div>

              {/* Enterprise Plan */}
              <div className="bg-card border border-border p-8 md:p-12">
                <h3 className="text-2xl md:text-3xl font-bold uppercase mb-2">Enterprise</h3>
                <p className="text-muted-foreground mb-8">For teams and organizations</p>

                <div className="mb-8">
                  <p className="text-4xl md:text-5xl font-bold">$29</p>
                  <p className="text-muted-foreground text-sm mt-2">per month</p>
                </div>

                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span>Unlimited credits</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span>24/7 dedicated support</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span>Custom integrations</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span>Team management</span>
                  </li>
                </ul>

                <Button
                  onClick={() => handlePlanUpgrade("enterprise")}
                  variant="outline"
                  className="w-full uppercase font-bold"
                >
                  Upgrade to Enterprise
                </Button>
              </div>
            </div>
          </section>

          {/* Red Divider */}
          <div className="h-1 w-full bg-primary mb-12 md:mb-16" />

          {/* Buy Credits Section */}
          <section>
            <h2 className="text-3xl md:text-4xl font-bold uppercase mb-12 text-primary">
              Buy Credits
            </h2>

            <div className="bg-card border border-border p-8 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                {/* Credit Packages */}
                <div>
                  <h3 className="text-xl md:text-2xl font-bold uppercase mb-6">
                    Choose Amount
                  </h3>

                  <div className="space-y-3 mb-8">
                    {[
                      { amount: 50, price: 5 },
                      { amount: 100, price: 9 },
                      { amount: 250, price: 20 },
                      { amount: 500, price: 35 },
                    ].map((pkg) => (
                      <button
                        key={pkg.amount}
                        onClick={() => setCreditAmount(pkg.amount)}
                        className={`w-full p-4 border-2 text-left transition-all ${
                          creditAmount === pkg.amount
                            ? "border-primary bg-primary/10"
                            : "border-border hover:border-primary"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold uppercase">{pkg.amount} Credits</span>
                          <span className="text-primary font-bold">${pkg.price}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Summary */}
                <div>
                  <h3 className="text-xl md:text-2xl font-bold uppercase mb-6">
                    Order Summary
                  </h3>

                  <div className="space-y-4 mb-8">
                    <div className="flex items-center justify-between pb-4 border-b border-border">
                      <span className="text-muted-foreground">Credits</span>
                      <span className="font-bold text-lg">{creditAmount}</span>
                    </div>

                    <div className="flex items-center justify-between pb-4 border-b border-border">
                      <span className="text-muted-foreground">Price per Credit</span>
                      <span className="font-bold">${(creditAmount === 50 ? 0.1 : creditAmount === 100 ? 0.09 : creditAmount === 250 ? 0.08 : 0.07).toFixed(2)}</span>
                    </div>

                    <div className="flex items-center justify-between text-lg font-bold pt-4">
                      <span>Total</span>
                      <span className="text-primary text-2xl">
                        $
                        {(
                          creditAmount === 50
                            ? 5
                            : creditAmount === 100
                            ? 9
                            : creditAmount === 250
                            ? 20
                            : 35
                        ).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <Button
                    onClick={handleBuyCredits}
                    className="w-full bg-primary text-primary-foreground uppercase font-bold py-4 text-lg"
                  >
                    Proceed to Payment
                  </Button>

                  <p className="text-xs text-muted-foreground mt-4 text-center">
                    Credits never expire and can be used anytime.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
