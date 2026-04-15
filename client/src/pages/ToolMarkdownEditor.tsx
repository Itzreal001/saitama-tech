import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { Streamdown } from "streamdown";

export default function ToolMarkdownEditor() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [markdown, setMarkdown] = useState("# Welcome to Markdown Editor\n\nStart typing markdown here...");

  const downloadMarkdown = () => {
    const element = document.createElement("a");
    const file = new Blob([markdown], { type: "text/markdown" });
    element.href = URL.createObjectURL(file);
    element.download = "document.md";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const downloadHTML = () => {
    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Markdown Document</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
      line-height: 1.6;
      max-width: 900px;
      margin: 0 auto;
      padding: 20px;
      background: #fff;
      color: #333;
    }
    h1, h2, h3, h4, h5, h6 {
      margin-top: 24px;
      margin-bottom: 16px;
      font-weight: 600;
    }
    h1 { font-size: 2em; border-bottom: 1px solid #eaecef; padding-bottom: 0.3em; }
    h2 { font-size: 1.5em; border-bottom: 1px solid #eaecef; padding-bottom: 0.3em; }
    h3 { font-size: 1.25em; }
    code {
      background: #f6f8fa;
      padding: 0.2em 0.4em;
      border-radius: 3px;
      font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace;
    }
    pre {
      background: #f6f8fa;
      padding: 16px;
      border-radius: 6px;
      overflow-x: auto;
    }
    pre code {
      background: none;
      padding: 0;
    }
    blockquote {
      border-left: 4px solid #ddd;
      margin: 0;
      padding-left: 16px;
      color: #666;
    }
    a {
      color: #0366d6;
      text-decoration: none;
    }
    a:hover {
      text-decoration: underline;
    }
    table {
      border-collapse: collapse;
      width: 100%;
      margin: 16px 0;
    }
    table th, table td {
      border: 1px solid #ddd;
      padding: 8px 13px;
      text-align: left;
    }
    table tr:nth-child(2n) {
      background: #f6f8fa;
    }
  </style>
</head>
<body>
  <div class="content">
    ${markdown}
  </div>
</body>
</html>`;
    const element = document.createElement("a");
    const file = new Blob([htmlContent], { type: "text/html" });
    element.href = URL.createObjectURL(file);
    element.download = "document.html";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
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
        <div className="container max-w-7xl">
          {/* Title */}
          <section className="mb-12 md:mb-16">
            <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-4">
              Markdown Editor
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Live preview markdown editor with export to MD and HTML. Free to use, unlimited edits.
            </p>
          </section>

          {/* Red Divider */}
          <div className="h-1 w-full bg-primary mb-12 md:mb-16" />

          {/* Editor Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 mb-12">
            {/* Editor Section */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl md:text-3xl font-bold uppercase text-primary">
                  Editor
                </h2>
                <div className="flex gap-2">
                  <Button
                    onClick={downloadMarkdown}
                    variant="outline"
                    className="text-xs uppercase font-bold"
                  >
                    Download MD
                  </Button>
                  <Button
                    onClick={downloadHTML}
                    className="text-xs uppercase font-bold bg-primary text-primary-foreground"
                  >
                    Download HTML
                  </Button>
                </div>
              </div>

              <textarea
                value={markdown}
                onChange={(e) => setMarkdown(e.target.value)}
                className="w-full h-96 md:h-[600px] px-6 py-4 bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all font-mono text-sm resize-none"
                placeholder="Enter markdown here..."
              />

              <p className="text-xs text-muted-foreground mt-4">
                Supports standard markdown syntax including headings, lists, code blocks, links, and more.
              </p>
            </div>

            {/* Preview Section */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold uppercase mb-6 text-primary">
                Preview
              </h2>

              <div className="bg-card border border-border p-8 md:p-12 h-96 md:h-[600px] overflow-y-auto">
                <div className="prose prose-invert max-w-none">
                  <Streamdown>{markdown}</Streamdown>
                </div>
              </div>
            </div>
          </div>

          {/* Red Divider */}
          <div className="h-1 w-full bg-primary mb-12 md:mb-16" />

          {/* Help Section */}
          <div className="bg-card border border-border p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold uppercase mb-8 text-primary">
              Markdown Syntax Guide
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div>
                  <p className="font-bold uppercase text-sm mb-2">Headings</p>
                  <code className="block bg-background p-2 text-xs">
                    # H1<br />
                    ## H2<br />
                    ### H3
                  </code>
                </div>

                <div>
                  <p className="font-bold uppercase text-sm mb-2">Text Formatting</p>
                  <code className="block bg-background p-2 text-xs">
                    **bold**<br />
                    *italic*<br />
                    ~~strikethrough~~
                  </code>
                </div>

                <div>
                  <p className="font-bold uppercase text-sm mb-2">Lists</p>
                  <code className="block bg-background p-2 text-xs">
                    - Item 1<br />
                    - Item 2<br />
                    1. First<br />
                    2. Second
                  </code>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="font-bold uppercase text-sm mb-2">Links & Images</p>
                  <code className="block bg-background p-2 text-xs">
                    [Link](url)<br />
                    ![Alt](image.jpg)
                  </code>
                </div>

                <div>
                  <p className="font-bold uppercase text-sm mb-2">Code</p>
                  <code className="block bg-background p-2 text-xs">
                    `inline code`<br />
                    ```<br />
                    code block<br />
                    ```
                  </code>
                </div>

                <div>
                  <p className="font-bold uppercase text-sm mb-2">Blockquote</p>
                  <code className="block bg-background p-2 text-xs">
                    &gt; Quote text
                  </code>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
