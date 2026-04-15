import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { StreamingOutput } from "@/components/StreamingOutput";
import { useLocation } from "wouter";

export default function ToolResumeBuilder() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    summary: "",
    experience: "",
    education: "",
    skills: "",
  });

  const [output, setOutput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");

  const generateMutation = trpc.tools.generateResume.useMutation({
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
      setError("Failed to generate resume");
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
              Resume Builder
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Generate professional resumes and cover letters. 20 credits per generation.
            </p>
          </section>

          {/* Red Divider */}
          <div className="h-1 w-full bg-primary mb-12 md:mb-16" />

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {/* Form Section */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold uppercase mb-8 text-primary">
                Your Information
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Full Name */}
                <div>
                  <label className="block text-sm md:text-base font-bold uppercase mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm md:text-base font-bold uppercase mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                    required
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm md:text-base font-bold uppercase mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="(optional)"
                    className="w-full px-4 py-3 bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                  />
                </div>

                {/* Professional Summary */}
                <div>
                  <label className="block text-sm md:text-base font-bold uppercase mb-2">
                    Professional Summary *
                  </label>
                  <textarea
                    name="summary"
                    value={formData.summary}
                    onChange={handleInputChange}
                    placeholder="Brief overview of your professional background"
                    rows={3}
                    className="w-full px-4 py-3 bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all resize-none"
                    required
                  />
                </div>

                {/* Experience */}
                <div>
                  <label className="block text-sm md:text-base font-bold uppercase mb-2">
                    Work Experience *
                  </label>
                  <textarea
                    name="experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                    placeholder="List your work experience and achievements"
                    rows={3}
                    className="w-full px-4 py-3 bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all resize-none"
                    required
                  />
                </div>

                {/* Education */}
                <div>
                  <label className="block text-sm md:text-base font-bold uppercase mb-2">
                    Education *
                  </label>
                  <textarea
                    name="education"
                    value={formData.education}
                    onChange={handleInputChange}
                    placeholder="Your educational background"
                    rows={2}
                    className="w-full px-4 py-3 bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all resize-none"
                    required
                  />
                </div>

                {/* Skills */}
                <div>
                  <label className="block text-sm md:text-base font-bold uppercase mb-2">
                    Skills *
                  </label>
                  <textarea
                    name="skills"
                    value={formData.skills}
                    onChange={handleInputChange}
                    placeholder="List your key skills"
                    rows={2}
                    className="w-full px-4 py-3 bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all resize-none"
                    required
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isGenerating || !formData.fullName || !formData.email || !formData.summary || !formData.experience || !formData.education || !formData.skills}
                  className="w-full px-8 py-4 bg-primary text-primary-foreground text-base md:text-lg uppercase font-bold tracking-wider hover:opacity-90 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isGenerating ? "Generating..." : "Generate Resume"}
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
                Generated Resume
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
