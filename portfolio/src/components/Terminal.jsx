import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useTranslation } from "react-i18next";
import {
  Home,
  User,
  BookOpen,
  Wrench,
  FolderGit2,
  Mail,
  Sun,
  Moon,
  Globe,
  Terminal as TerminalIcon,
  Search,
  ArrowRight,
  HelpCircle,
  FileDown,
  X,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { GoogleScholarIcon } from "@/components/icons/GoogleScholarIcon";
import { PROFILE_INFO, getCvAsset } from "@/config/profileData";
import { cn } from "@/lib/utils";

export const Terminal = ({
  isOpen,
  onClose,
  onNavigate,
  isDarkMode,
  onToggleTheme,
}) => {
  const { t, i18n } = useTranslation();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const shortcutLabel = useMemo(() => {
    if (typeof navigator === "undefined") return "Ctrl+K";
    return /Mac|iPhone|iPad|iPod/i.test(
      navigator.platform || navigator.userAgent
    )
      ? "⌘K"
      : "Ctrl+K";
  }, []);

  const cvAsset = getCvAsset(i18n.resolvedLanguage || i18n.language);

  const commands = [
    {
      id: "home",
      icon: Home,
      label: t("navbar.home"),
      description: t("terminal.homeDesc"),
      action: () => onNavigate?.("hero"),
    },
    {
      id: "about",
      icon: User,
      label: t("navbar.about"),
      description: t("terminal.aboutDesc"),
      action: () => onNavigate?.("about"),
    },
    {
      id: "publications",
      icon: BookOpen,
      label: t("navbar.publications"),
      description: t("terminal.publicationsDesc"),
      action: () => onNavigate?.("publications"),
    },
    {
      id: "skills",
      icon: Wrench,
      label: t("navbar.skills"),
      description: t("terminal.skillsDesc"),
      action: () => onNavigate?.("skills"),
    },
    {
      id: "projects",
      icon: FolderGit2,
      label: t("navbar.projects"),
      description: t("terminal.projectsDesc"),
      action: () => onNavigate?.("projects"),
    },
    {
      id: "contact",
      icon: Mail,
      label: t("navbar.contact"),
      description: t("terminal.contactDesc"),
      action: () => onNavigate?.("contact"),
    },
    { id: "divider-1", divider: true },
    {
      id: "download-cv",
      icon: FileDown,
      label: t("about.downloadBtn"),
      description: t("terminal.downloadCvDesc"),
      action: () => {
        const link = document.createElement("a");
        link.href = cvAsset.url;
        link.download = cvAsset.fileName;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      },
    },
    {
      id: "theme",
      icon: isDarkMode ? Sun : Moon,
      label: t("terminal.toggleTheme"),
      description: t("terminal.toggleThemeDesc"),
      action: () => onToggleTheme?.(),
    },
    {
      id: "lang-en",
      icon: Globe,
      label: "English",
      description: t("terminal.switchLang"),
      action: () => i18n.changeLanguage("en"),
    },
    {
      id: "lang-es",
      icon: Globe,
      label: "Español",
      description: t("terminal.switchLang"),
      action: () => i18n.changeLanguage("es"),
    },
    {
      id: "lang-fr",
      icon: Globe,
      label: "Français",
      description: t("terminal.switchLang"),
      action: () => i18n.changeLanguage("fr"),
    },
    { id: "divider-2", divider: true },
    {
      id: "github",
      icon: FaGithub,
      label: "GitHub",
      description: t("terminal.openGithub"),
      action: () =>
        window.open(PROFILE_INFO.socials.github.url, "_blank", "noopener,noreferrer"),
    },
    {
      id: "linkedin",
      icon: FaLinkedinIn,
      label: "LinkedIn",
      description: t("terminal.openLinkedin"),
      action: () =>
        window.open(PROFILE_INFO.socials.linkedin.url, "_blank", "noopener,noreferrer"),
    },
    {
      id: "scholar",
      icon: GoogleScholarIcon,
      label: "Google Scholar",
      description: t("terminal.openScholar"),
      action: () =>
        window.open(PROFILE_INFO.socials.scholar.url, "_blank", "noopener,noreferrer"),
    },
  ];

  const filteredCommands = commands.filter((cmd) => {
    if (cmd.divider) {
      return query === "";
    }
    const q = query.toLowerCase();
    return (
      cmd.label.toLowerCase().includes(q) ||
      (cmd.description && cmd.description.toLowerCase().includes(q)) ||
      cmd.id.toLowerCase().includes(q)
    );
  });

  const selectableCommands = filteredCommands.filter((c) => !c.divider);

  const executeCommand = useCallback(
    (cmd) => {
      if (cmd && cmd.action) {
        cmd.action();
        setQuery("");
        setSelectedIndex(0);
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          if (selectableCommands.length === 0) return;
          setSelectedIndex((prev) =>
            prev < selectableCommands.length - 1 ? prev + 1 : 0
          );
          break;
        case "ArrowUp":
          e.preventDefault();
          if (selectableCommands.length === 0) return;
          setSelectedIndex((prev) =>
            prev > 0 ? prev - 1 : selectableCommands.length - 1
          );
          break;
        case "Enter":
          e.preventDefault();
          executeCommand(selectableCommands[selectedIndex]);
          break;
        case "Escape":
          e.preventDefault();
          onClose();
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, selectedIndex, selectableCommands, executeCommand, onClose]);

  useEffect(() => {
    if (listRef.current) {
      const selected = listRef.current.querySelector("[data-selected='true']");
      if (selected) {
        selected.scrollIntoView({ block: "nearest" });
      }
    }
  }, [selectedIndex]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[998] terminal-backdrop"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed top-[12vh] left-1/2 -translate-x-1/2 z-[999] w-[92vw] max-w-lg"
          >
            <div className="window-tile overflow-hidden shadow-2xl">
              {/* Barra superior del modal */}
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/50">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 mr-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
                  </div>
                  <TerminalIcon className="size-3.5 text-muted" />
                  <span className="text-xs font-mono text-muted">
                    {t("terminal.title")}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1 rounded hover:bg-border/50 transition-colors cursor-pointer"
                >
                  <X className="size-3.5 text-muted" />
                </button>
              </div>

              {/* Buscador */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-border/30">
                <Search className="size-4 text-muted shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t("terminal.placeholder")}
                  className="flex-1 bg-transparent text-foreground text-sm font-mono placeholder:text-muted/50 outline-none"
                />
                <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono text-muted border border-border/50 rounded bg-background/50">
                  ESC
                </kbd>
              </div>

              {/* Lista de acciones */}
              <div ref={listRef} className="max-h-[52vh] overflow-y-auto py-2">
                {selectableCommands.length === 0 ? (
                  <div className="flex flex-col items-center gap-2 py-8 text-muted">
                    <HelpCircle className="size-6 opacity-40" />
                    <p className="text-sm">{t("terminal.noResults")}</p>
                  </div>
                ) : (
                  filteredCommands.map((cmd) => {
                    if (cmd.divider) {
                      return (
                        <div
                          key={cmd.id}
                          className="h-px mx-4 my-1 bg-border/30"
                        />
                      );
                    }

                    const selectableIndex = selectableCommands.findIndex(
                      (c) => c.id === cmd.id
                    );
                    const isSelected = selectableIndex === selectedIndex;

                    return (
                      <button
                        key={cmd.id}
                        type="button"
                        data-selected={isSelected}
                        onClick={() => executeCommand(cmd)}
                        onMouseEnter={() => setSelectedIndex(selectableIndex)}
                        className={cn(
                          "w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors cursor-pointer",
                          isSelected
                            ? "bg-primary/10 text-foreground"
                            : "text-muted hover:text-foreground"
                        )}
                      >
                        <cmd.icon className="size-4 shrink-0" />
                        <div className="flex-1 min-w-0">
                          <span className="text-sm font-medium block truncate">
                            {cmd.label}
                          </span>
                          {cmd.description && (
                            <span className="text-xs text-muted/70 block truncate">
                              {cmd.description}
                            </span>
                          )}
                        </div>
                        {isSelected && (
                          <ArrowRight className="size-3.5 text-primary shrink-0" />
                        )}
                      </button>
                    );
                  })
                )}
              </div>

              {/* Pie de ayuda */}
              <div className="flex items-center justify-between px-4 py-2 border-t border-border/30 text-[10px] font-mono text-muted/60">
                <span>
                  ↑↓ {t("terminal.navigate")} · ↵ {t("terminal.select")}
                </span>
                <span>{shortcutLabel}</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Terminal;
