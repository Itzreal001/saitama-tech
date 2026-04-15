import { useEffect, useState } from "react";
import { Streamdown } from "streamdown";

interface StreamingOutputProps {
  isStreaming: boolean;
  content: string;
  error?: string;
}

/**
 * StreamingOutput Component
 * Renders LLM responses with word-by-word streaming animation
 * Displays markdown content with proper formatting
 */
export function StreamingOutput({ isStreaming, content, error }: StreamingOutputProps) {
  const [displayedContent, setDisplayedContent] = useState("");

  useEffect(() => {
    if (!isStreaming) {
      setDisplayedContent(content);
      return;
    }

    let index = 0;
    const interval = setInterval(() => {
      if (index < content.length) {
        setDisplayedContent(content.substring(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 10); // 10ms per character for smooth streaming

    return () => clearInterval(interval);
  }, [content, isStreaming]);

  if (error) {
    return (
      <div className="bg-red-900 border border-red-700 p-6 text-red-100">
        <p className="font-bold uppercase mb-2">Error</p>
        <p>{error}</p>
      </div>
    );
  }

  if (!displayedContent && !isStreaming) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p className="text-lg uppercase font-bold tracking-wide">No output yet</p>
        <p className="text-sm mt-2">Generate content to see results here</p>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border p-8 md:p-12 min-h-96">
      {displayedContent ? (
        <div className="prose prose-invert max-w-none">
          <Streamdown>{displayedContent}</Streamdown>
        </div>
      ) : (
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin text-4xl mb-4">⚙</div>
            <p className="text-lg uppercase font-bold tracking-wide">Generating...</p>
          </div>
        </div>
      )}
    </div>
  );
}
