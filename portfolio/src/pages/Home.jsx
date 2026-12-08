import { useState, useEffect, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { BootSequence } from "@/components/BootSequence";
import { TerminalShell } from "@/components/TerminalShell";
import { Terminal } from "@/components/Terminal";
import { getRouteForSection, getSectionFromPath } from "@/config/profileData";
import { useDocumentSeo } from "@/lib/useDocumentSeo";

const BOT_USER_AGENT_PATTERN =
  /bot|crawl|spider|slurp|googlebot|bingbot|linkedinbot|twitterbot|facebookexternalhit|whatsapp|discordbot|slackbot/i;

const shouldSkipBootSequence = () => {
  if (typeof window === "undefined") return true;
  if (sessionStorage.getItem("portfolio-booted") === "true") return true;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    return true;
  }
  const userAgent = navigator.userAgent || "";
  if (navigator.webdriver || BOT_USER_AGENT_PATTERN.test(userAgent)) {
    return true;
  }
  return false;
};

export const Home = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const activeSection = getSectionFromPath(location.pathname);
  useDocumentSeo(activeSection);

  const [isBooted, setIsBooted] = useState(shouldSkipBootSequence);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [hasNavigated, setHasNavigated] = useState(
    () => activeSection !== "hero"
  );
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window === "undefined") return true;
    const savedTheme = localStorage.getItem("theme");
    return savedTheme ? savedTheme === "dark" : true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  const handleToggleTheme = useCallback(() => {
    setIsDarkMode((prev) => !prev);
  }, []);

  const handleBootComplete = useCallback(() => {
    setIsBooted(true);
  }, []);

  const handleSectionChange = useCallback(
    (sectionId) => {
      setHasNavigated(true);
      const targetRoute = getRouteForSection(sectionId);
      if (location.pathname !== targetRoute) {
        navigate(targetRoute);
      }
    },
    [location.pathname, navigate]
  );

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsTerminalOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="relative h-screen w-full bg-background text-foreground flex items-center justify-center overflow-hidden p-3 sm:p-4 md:p-6 lg:p-8">
      {/* Fondos ambientales sutiles detrás de la terminal */}
      <div className="gradient-mesh" aria-hidden="true" />
      <div className="grid-overlay" aria-hidden="true" />

      {/* El portafolio siempre se monta en el DOM desde t=0ms para indexación inmediata */}
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        <TerminalShell
          activeSection={activeSection}
          hasNavigated={hasNavigated || activeSection !== "hero"}
          onSectionChange={handleSectionChange}
          onOpenCommandPalette={() => setIsTerminalOpen(true)}
          isDarkMode={isDarkMode}
          onToggleTheme={handleToggleTheme}
        />
      </div>

      {/* Animación de arranque únicamente como capa visual superpuesta para humanos */}
      {!isBooted && <BootSequence onComplete={handleBootComplete} />}

      {/* Paleta de Comandos (Ctrl+K / ⌘K) */}
      <Terminal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
        onNavigate={handleSectionChange}
        isDarkMode={isDarkMode}
        onToggleTheme={handleToggleTheme}
      />
    </div>
  );
};

export default Home;
