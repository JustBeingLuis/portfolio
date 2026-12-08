import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LanguageSelector } from "@/components/LanguageSelector";
import { getRouteForSection } from "@/config/profileData";

const NAV_ITEMS = [
  { key: "home", sectionId: "hero" },
  { key: "about", sectionId: "about" },
  { key: "publications", sectionId: "publications" },
  { key: "skills", sectionId: "skills" },
  { key: "projects", sectionId: "projects" },
  { key: "contact", sectionId: "contact" },
];

export const Navbar = ({
  activeSection,
  onSectionChange,
  isDarkMode,
  onToggleTheme,
}) => {
  const { t } = useTranslation();

  return (
    <nav
      aria-label="Primary Portfolio Navigation"
      className="w-full flex items-center justify-between relative"
    >
      <div className="flex items-center overflow-x-auto no-scrollbar flex-1">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.sectionId;
          const targetRoute = getRouteForSection(item.sectionId);

          return (
            <Link
              key={item.key}
              to={targetRoute}
              onClick={() => onSectionChange?.(item.sectionId)}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "relative px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-300 border-r border-[hsl(var(--border)/0.5)] whitespace-nowrap cursor-pointer",
                isActive
                  ? "bg-[hsl(var(--card)/0.5)] text-[hsl(var(--primary))] border-t-2 border-t-[hsl(var(--primary))]"
                  : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--card)/0.2)] border-t-2 border-t-transparent"
              )}
            >
              {t(`navbar.${item.key}`)}
              {isActive && (
                <motion.span
                  layoutId="activeTabIndicator"
                  className="absolute bottom-0 left-0 w-full h-0.5 bg-[hsl(var(--primary))]/20"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
      </div>
      <div className="px-4 flex items-center gap-2 shrink-0 border-l border-[hsl(var(--border)/0.5)]">
        <LanguageSelector />
        <ThemeToggle isDarkMode={isDarkMode} onToggleTheme={onToggleTheme} />
      </div>
    </nav>
  );
};

export default Navbar;
