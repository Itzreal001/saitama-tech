import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Loader2 } from "lucide-react";

export default function Profile() {
  const { user, isAuthenticated, logout } = useAuth();
  const [, setLocation] = useLocation();
  
  const subscriptionQuery = trpc.subscriptions.getCurrent.useQuery();
  const transactionHistoryQuery = trpc.subscriptions.getTransactionHistory.useQuery({ limit: 10 });

  if (!isAuthenticated || !user) {
    return null;
  }

  const handleLogout = async () => {
    await logout();
    setLocation("/");
  };

  const subscription = subscriptionQuery.data;
  const transactions = transactionHistoryQuery.data?.transactions || [];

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
              Profile
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Manage your account and subscription settings.
            </p>
          </section>

          {/* Red Divider */}
          <div className="h-1 w-full bg-primary mb-12 md:mb-16" />

          {/* Account Information */}
          <section className="mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold uppercase mb-8 text-primary">
              Account Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {/* Name */}
              <div className="bg-card border border-border p-6 md:p-8">
                <p className="text-sm md:text-base font-bold uppercase text-muted-foreground mb-2">
                  Full Name
                </p>
                <p className="text-xl md:text-2xl font-bold">{user.name || "Not provided"}</p>
              </div>

              {/* Email */}
              <div className="bg-card border border-border p-6 md:p-8">
                <p className="text-sm md:text-base font-bold uppercase text-muted-foreground mb-2">
                  Email Address
                </p>
                <p className="text-xl md:text-2xl font-bold break-all">{user.email || "Not provided"}</p>
              </div>

              {/* Member Since */}
              <div className="bg-card border border-border p-6 md:p-8">
                <p className="text-sm md:text-base font-bold uppercase text-muted-foreground mb-2">
                  Member Since
                </p>
                <p className="text-xl md:text-2xl font-bold">
                  {new Date(user.createdAt).toLocaleDateString()}
                </p>
              </div>

              {/* Last Sign In */}
              <div className="bg-card border border-border p-6 md:p-8">
                <p className="text-sm md:text-base font-bold uppercase text-muted-foreground mb-2">
                  Last Sign In
                </p>
                <p className="text-xl md:text-2xl font-bold">
                  {new Date(user.lastSignedIn).toLocaleDateString()}
                </p>
              </div>
            </div>
          </section>

          {/* Red Divider */}
          <div className="h-1 w-full bg-primary mb-12 md:mb-16" />

          {/* Subscription & Credits */}
          <section className="mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold uppercase mb-8 text-primary">
              Subscription & Credits
            </h2>

            {subscriptionQuery.isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="animate-spin mr-2" />
                <span>Loading subscription data...</span>
              </div>
            ) : subscription ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-8">
                  {/* Current Plan */}
                  <div className="bg-card border border-border p-6 md:p-8">
                    <p className="text-sm md:text-base font-bold uppercase text-muted-foreground mb-2">
                      Current Plan
                    </p>
                    <p className="text-3xl md:text-4xl font-bold uppercase text-primary mb-6">
                      {subscription.tier}
                    </p>
                    <Button
                      onClick={() => setLocation("/upgrade")}
                      className="w-full bg-primary text-primary-foreground uppercase font-bold"
                    >
                      Upgrade to Pro
                    </Button>
                  </div>

                  {/* Credits Balance */}
                  <div className="bg-card border border-border p-6 md:p-8">
                    <p className="text-sm md:text-base font-bold uppercase text-muted-foreground mb-2">
                      Credits Available
                    </p>
                    <p className="text-3xl md:text-4xl font-bold text-primary mb-2">
                      {subscription.creditsBalance}
                    </p>
                    <p className="text-xs md:text-sm text-muted-foreground mb-6">
                      {subscription.monthlyCredits} per month
                    </p>
                    <Button
                      onClick={() => setLocation("/upgrade")}
                      variant="outline"
                      className="w-full uppercase font-bold"
                    >
                      Buy More Credits
                    </Button>
                  </div>
                </div>

                {/* Plan Details */}
                <div className="bg-card border border-border p-8 md:p-12">
                  <h3 className="text-xl md:text-2xl font-bold uppercase mb-6 text-primary">
                    {subscription.tier.charAt(0).toUpperCase() + subscription.tier.slice(1)} Plan Includes
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-bold text-lg mt-1">✓</span>
                      <span className="text-base md:text-lg">{subscription.monthlyCredits} credits per month</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-bold text-lg mt-1">✓</span>
                      <span className="text-base md:text-lg">Access to all AI tools</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-bold text-lg mt-1">✓</span>
                      <span className="text-base md:text-lg">Unlimited password checker</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-bold text-lg mt-1">✓</span>
                      <span className="text-base md:text-lg">Unlimited markdown editor</span>
                    </li>
                  </ul>
                </div>
              </>
            ) : null}
          </section>

          {/* Red Divider */}
          <div className="h-1 w-full bg-primary mb-12 md:mb-16" />

          {/* Recent Activity */}
          <section className="mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold uppercase mb-8 text-primary">
              Recent Activity
            </h2>

            {transactionHistoryQuery.isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="animate-spin mr-2" />
                <span>Loading activity...</span>
              </div>
            ) : transactions.length > 0 ? (
              <div className="bg-card border border-border overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border bg-background/50">
                        <th className="px-6 py-4 text-left text-sm font-bold uppercase">Tool</th>
                        <th className="px-6 py-4 text-left text-sm font-bold uppercase">Type</th>
                        <th className="px-6 py-4 text-right text-sm font-bold uppercase">Credits</th>
                        <th className="px-6 py-4 text-right text-sm font-bold uppercase">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {transactions.map((tx: any, idx: number) => (
                        <tr key={idx} className="border-b border-border hover:bg-background/50">
                          <td className="px-6 py-4 text-sm capitalize">{tx.toolType?.replace(/_/g, " ")}</td>
                          <td className="px-6 py-4 text-sm capitalize">{tx.transactionType}</td>
                          <td className="px-6 py-4 text-sm text-right font-bold">
                            <span className={tx.creditsUsed > 0 ? "text-red-500" : "text-green-500"}>
                              {tx.creditsUsed > 0 ? "-" : "+"}{Math.abs(tx.creditsUsed)}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-right text-muted-foreground">
                            {new Date(tx.createdAt).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="bg-card border border-border p-8 md:p-12 text-center">
                <p className="text-muted-foreground">No activity yet. Start using tools to see your history.</p>
              </div>
            )}
          </section>

          {/* Red Divider */}
          <div className="h-1 w-full bg-primary mb-12 md:mb-16" />

          {/* Danger Zone */}
          <section>
            <h2 className="text-3xl md:text-4xl font-bold uppercase mb-8 text-primary">
              Account Actions
            </h2>

            <div className="bg-card border border-red-700 p-8 md:p-12">
              <h3 className="text-xl md:text-2xl font-bold uppercase mb-4 text-red-500">
                Sign Out
              </h3>
              <p className="text-muted-foreground mb-6">
                You will be logged out of your account and redirected to the landing page.
              </p>
              <Button
                onClick={handleLogout}
                className="bg-red-700 text-white uppercase font-bold hover:bg-red-800"
              >
                Sign Out
              </Button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
