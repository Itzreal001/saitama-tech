import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { StreamingOutput } from "@/components/StreamingOutput";
import { useLocation } from "wouter";

export default function ToolBirthdayMessage() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [formData, setFormData] = useState({
    recipientName: "",
    age: "",
    relationship: "",
    personalDetails: "",
    tone: "heartfelt" as const,
  });

  const [output, setOutput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");

  const generateMutation = trpc.tools.generateBirthdayMessage.useMutation({
    onSuccess: (data) => {
      setOutput(typeof data.content === 'string' ? data.content : '');
      setIsGenerating(false);
    },
    onError: (err) => {
      setError(err.message);
      setIsGenerating(false);
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setOutput("");
    setIsGenerating(true);

    try {
      await generateMutation.mutateAsync({
        recipientName: formData.recipientName,
        age: formData.age ? parseInt(formData.age) : undefined,
        relationship: formData.relationship || undefined,
        personalDetails: formData.personalDetails || undefined,
        tone: formData.tone,
      });
    } catch (err) {
      setError("Failed to generate birthday message");
      setIsGenerating(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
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
              Birthday Message
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Create personalized birthday messages in seconds. 5 credits per generation.
            </p>
          </section>

          {/* Red Divider */}
          <div className="h-1 w-full bg-primary mb-12 md:mb-16" />

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {/* Form Section */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold uppercase mb-8 text-primary">
                Recipient Details
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Recipient Name */}
                <div>
                  <label className="block text-sm md:text-base font-bold uppercase mb-2">
                    Recipient Name *
                  </label>
                  <input
                    type="text"
                    name="recipientName"
                    value={formData.recipientName}
                    onChange={handleInputChange}
                    placeholder="e.g., Sarah"
                    className="w-full px-4 py-3 bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                    required
                  />
                </div>

                {/* Age */}
                <div>
                  <label className="block text-sm md:text-base font-bold uppercase mb-2">
                    Age
                  </label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleInputChange}
                    placeholder="(optional)"
                    min="1"
                    max="150"
                    className="w-full px-4 py-3 bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                  />
                </div>

                {/* Relationship */}
                <div>
                  <label className="block text-sm md:text-base font-bold uppercase mb-2">
                    Relationship
                  </label>
                  <input
                    type="text"
                    name="relationship"
                    value={formData.relationship}
                    onChange={handleInputChange}
                    placeholder="e.g., Friend, Sister, Colleague"
                    className="w-full px-4 py-3 bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                  />
                </div>

                {/* Personal Details */}
                <div>
                  <label className="block text-sm md:text-base font-bold uppercase mb-2">
                    Personal Details
                  </label>
                  <textarea
                    name="personalDetails"
                    value={formData.personalDetails}
                    onChange={handleInputChange}
                    placeholder="Shared memories, interests, or special moments (optional)"
                    rows={3}
                    className="w-full px-4 py-3 bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all resize-none"
                  />
                </div>

                {/* Tone */}
                <div>
                  <label className="block text-sm md:text-base font-bold uppercase mb-2">
                    Message Tone
                  </label>
                  <select
                    name="tone"
                    value={formData.tone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-input border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                  >
                    <option value="heartfelt">Heartfelt</option>
                    <option value="formal">Formal</option>
                    <option value="casual">Casual</option>
                    <option value="funny">Funny</option>
                  </select>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isGenerating || !formData.recipientName}
                  className="w-full px-8 py-4 bg-primary text-primary-foreground text-base md:text-lg uppercase font-bold tracking-wider hover:opacity-90 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isGenerating ? "Generating..." : "Generate Message"}
                </Button>

                {error && (
                  <div className="bg-red-900 border border-red-700 p-4 text-red-100">
                    <p className="font-bold uppercase mb-1">Error</p>
                    <p className="text-sm">{error}</p>
                  </div>
                )}
              </form>
            </div>

            {/* Output Section */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold uppercase mb-8 text-primary">
                Generated Message
              </h2>
              <StreamingOutput
                isStreaming={isGenerating}
                content={output}
                error={error}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
