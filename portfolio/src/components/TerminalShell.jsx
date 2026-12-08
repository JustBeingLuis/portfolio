import { AnimatePresence, motion } from "motion/react";
import { PROFILE_INFO } from "@/config/profileData";
import CommandLine from "./CommandLine";
import StatusBar from "./StatusBar";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import AboutMe from "./AboutMe";
import Publications from "./Publications";
import Skills from "./Skills";
import Projects from "./Projects";
import Contact from "./Contact";

const SECTION_COMMANDS = {
  hero: "cd ~",
  about: "cd ~/about && cat profile.md",
  publications: "cd ~/research && cat publications.bib",
  skills: "sys-status --modules",
  projects: "cd ~/projects && ls -la",
  contact: "curl --socials",
};

export const TerminalShell = ({
  activeSection,
  hasNavigated,
  onSectionChange,
  onOpenCommandPalette,
  isDarkMode,
  onToggleTheme,
}) => {
  const currentCommand = hasNavigated
    ? SECTION_COMMANDS[activeSection] || `cd ~/${activeSection}`
    : "";

  return (
    <div className="terminal-shell">
      {/* Barra de título estilo ventana de terminal */}
      <div className="terminal-titlebar">
        <div className="flex gap-2 mr-4">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <div className="text-sm font-mono text-[hsl(var(--muted-foreground))] flex-1 text-center font-semibold">
          {PROFILE_INFO.terminalPrompt}: ~
        </div>
      </div>

      {/* Pestañas de navegación */}
      <div className="terminal-tabs">
        <Navbar
          activeSection={activeSection}
          onSectionChange={onSectionChange}
          isDarkMode={isDarkMode}
          onToggleTheme={onToggleTheme}
        />
      </div>

      {/* Cuerpo principal de la terminal (sin bloqueo en blanco durante el tipeo) */}
      <div className="terminal-body relative">
        <CommandLine command={currentCommand} />

        <div className="flex-1 w-full mt-2">
          <AnimatePresence mode="wait">
            {activeSection === "hero" && (
              <motion.div
                key="hero"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="h-full"
              >
                <HeroSection onNavigate={onSectionChange} />
              </motion.div>
            )}
            {activeSection === "about" && (
              <motion.div
                key="about"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <AboutMe />
              </motion.div>
            )}
            {activeSection === "publications" && (
              <motion.div
                key="publications"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <Publications />
              </motion.div>
            )}
            {activeSection === "skills" && (
              <motion.div
                key="skills"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <Skills />
              </motion.div>
            )}
            {activeSection === "projects" && (
              <motion.div
                key="projects"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <Projects />
              </motion.div>
            )}
            {activeSection === "contact" && (
              <motion.div
                key="contact"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <Contact />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Barra de estado inferior */}
      <StatusBar
        activeSection={activeSection}
        onOpenCommandPalette={onOpenCommandPalette}
      />
    </div>
  );
};

export default TerminalShell;
