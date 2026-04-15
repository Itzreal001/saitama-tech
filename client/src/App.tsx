import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Landing from "./pages/Landing";
import Profile from "./pages/Profile";
import Upgrade from "./pages/Upgrade";
import ToolReadmeGenerator from "./pages/ToolReadmeGenerator";
import ToolResumeBuilder from "./pages/ToolResumeBuilder";
import ToolBirthdayMessage from "./pages/ToolBirthdayMessage";
import ToolPasswordChecker from "./pages/ToolPasswordChecker";
import ToolMarkdownEditor from "./pages/ToolMarkdownEditor";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Landing} />
      <Route path={"/home"} component={Home} />
      <Route path={"/profile"} component={Profile} />
      <Route path={"/upgrade"} component={Upgrade} />
      <Route path={"/tools/readme-generator"} component={ToolReadmeGenerator} />
      <Route path={"/tools/resume-builder"} component={ToolResumeBuilder} />
      <Route path={"/tools/birthday-message"} component={ToolBirthdayMessage} />
      <Route path={"/tools/password-checker"} component={ToolPasswordChecker} />
      <Route path={"/tools/markdown-editor"} component={ToolMarkdownEditor} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
