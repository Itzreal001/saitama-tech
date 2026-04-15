import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { StreamingOutput } from "@/components/StreamingOutput";
import { useLocation } from "wouter";

export default function ToolReadmeGenerator() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [formData, setFormData] = useState({
    projectName: "",
    description: "",
    features: "",
    installation: "",
    usage: "",
  });

  const [output, setOutput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");

  const generateMutation = trpc.tools.generateReadme.useMutation({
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
      await generateMutation.mutateAsync(formData);
    } catch (err) {
      setError("Failed to generate README");
      setIsGenerating(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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
              README Generator
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Generate professional README files for your GitHub repositories. 10 credits per generation.
            </p>
          </section>

          {/* Red Divider */}
          <div className="h-1 w-full bg-primary mb-12 md:mb-16" />

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {/* Form Section */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold uppercase mb-8 text-primary">
                Project Details
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Project Name */}
                <div>
                  <label className="block text-sm md:text-base font-bold uppercase mb-2">
                    Project Name *
                  </label>
                  <input
                    type="text"
                    name="projectName"
                    value={formData.projectName}
                    onChange={handleInputChange}
                    placeholder="e.g., SaitamaTech"
                    className="w-full px-4 py-3 bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                    required
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm md:text-base font-bold uppercase mb-2">
                    Description *
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="What does your project do?"
                    rows={3}
                    className="w-full px-4 py-3 bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all resize-none"
                    required
                  />
                </div>

                {/* Features */}
                <div>
                  <label className="block text-sm md:text-base font-bold uppercase mb-2">
                    Key Features
                  </label>
                  <textarea
                    name="features"
                    value={formData.features}
                    onChange={handleInputChange}
                    placeholder="List main features (optional)"
                    rows={2}
                    className="w-full px-4 py-3 bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all resize-none"
                  />
                </div>

                {/* Installation */}
                <div>
                  <label className="block text-sm md:text-base font-bold uppercase mb-2">
                    Installation Instructions
                  </label>
                  <textarea
                    name="installation"
                    value={formData.installation}
                    onChange={handleInputChange}
                    placeholder="How to install/setup (optional)"
                    rows={2}
                    className="w-full px-4 py-3 bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all resize-none"
                  />
                </div>

                {/* Usage */}
                <div>
                  <label className="block text-sm md:text-base font-bold uppercase mb-2">
                    Usage Examples
                  </label>
                  <textarea
                    name="usage"
                    value={formData.usage}
                    onChange={handleInputChange}
                    placeholder="How to use the project (optional)"
                    rows={2}
                    className="w-full px-4 py-3 bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all resize-none"
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isGenerating || !formData.projectName || !formData.description}
                  className="w-full px-8 py-4 bg-primary text-primary-foreground text-base md:text-lg uppercase font-bold tracking-wider hover:opacity-90 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isGenerating ? "Generating..." : "Generate README"}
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
                Generated README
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
