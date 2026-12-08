import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { GoogleScholarIcon } from "@/components/icons/GoogleScholarIcon";
import { useTranslation } from "react-i18next";
import { FastFetch } from "@/components/FastFetch";
import { PROFILE_INFO, getRouteForSection } from "@/config/profileData";

export const HeroSection = ({ onNavigate }) => {
  const { t, i18n } = useTranslation();

  const roles = useMemo(
    () => [t("hero.roles.dev"), t("hero.roles.research"), t("hero.roles.ai")],
    [t]
  );

  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setDisplayText("");
    setIsDeleting(false);
  }, [i18n.language]);

  useEffect(() => {
    const currentRole = roles[currentRoleIndex % roles.length];
    let timeout;

    if (!isDeleting && displayText === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    } else if (isDeleting) {
      timeout = setTimeout(() => {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
      }, 28);
    } else {
      timeout = setTimeout(() => {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
      }, 55);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRoleIndex, roles]);

  const socialItems = [
    {
      href: PROFILE_INFO.socials.github.url,
      label: "github",
      Icon: FaGithub,
    },
    {
      href: PROFILE_INFO.socials.linkedin.url,
      label: "linkedin",
      Icon: FaLinkedinIn,
    },
    {
      href: PROFILE_INFO.socials.scholar.url,
      label: "scholar",
      Icon: GoogleScholarIcon,
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full h-full flex flex-col xl:flex-row items-center justify-between gap-8 xl:gap-12"
    >
      <div className="flex-1 font-mono text-left space-y-6 text-sm sm:text-base leading-relaxed max-w-2xl">
        {/* Comando 1: whoami */}
        <motion.div variants={itemVariants} className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-[hsl(var(--primary))] font-bold">
              {PROFILE_INFO.terminalPrompt}
            </span>
            <span className="text-[hsl(var(--muted))]">:</span>
            <span className="text-blue-400">~</span>
            <span className="text-[hsl(var(--foreground))]">$</span>
            <span className="text-[hsl(var(--foreground))]">whoami</span>
          </div>
          <h1 className="pl-4 text-2xl sm:text-3xl md:text-4xl font-bold text-[hsl(var(--foreground))] tracking-tight">
            {PROFILE_INFO.fullName}
          </h1>
        </motion.div>

        {/* Comando 2: cat roles.sh */}
        <motion.div variants={itemVariants} className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-[hsl(var(--primary))] font-bold">
              {PROFILE_INFO.terminalPrompt}
            </span>
            <span className="text-[hsl(var(--muted))]">:</span>
            <span className="text-blue-400">~</span>
            <span className="text-[hsl(var(--foreground))]">$</span>
            <span className="text-[hsl(var(--foreground))]">cat roles.sh</span>
          </div>
          <div className="pl-4 flex items-center min-h-[30px] text-[hsl(var(--muted-foreground))] border-l-2 border-[hsl(var(--primary))]/20 bg-[hsl(var(--primary))]/5 py-2 px-3 rounded w-fit">
            <span className="text-[hsl(var(--primary))] mr-2 font-bold">&gt;</span>
            <span className="text-[hsl(var(--primary))] font-medium">
              {displayText}
            </span>
            <span className="w-2 h-4 sm:h-5 bg-[hsl(var(--primary))] ml-1 animate-blink inline-block align-middle" />
          </div>
        </motion.div>

        {/* Comando 3: run --cta-action (enlaces rastreables <a href="...">) */}
        <motion.div variants={itemVariants} className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-[hsl(var(--primary))] font-bold">
              {PROFILE_INFO.terminalPrompt}
            </span>
            <span className="text-[hsl(var(--muted))]">:</span>
            <span className="text-blue-400">~</span>
            <span className="text-[hsl(var(--foreground))]">$</span>
            <span className="text-[hsl(var(--foreground))]">
              run --cta-action
            </span>
          </div>

          <div className="pl-4 flex flex-wrap gap-3 pt-2">
            <Link
              to={getRouteForSection("contact")}
              onClick={() => onNavigate?.("contact")}
              className="px-5 py-2.5 bg-[hsl(var(--primary))] hover:brightness-110 text-[hsl(var(--primary-foreground))] font-semibold rounded font-mono text-sm transition-all duration-200 active:scale-95 border border-[hsl(var(--primary))]/50 shadow-lg shadow-[hsl(var(--primary))]/10"
            >
              [ {t("hero.getInTouch", "GET_IN_TOUCH")} ]
            </Link>

            <Link
              to={getRouteForSection("publications")}
              onClick={() => onNavigate?.("publications")}
              className="px-5 py-2.5 bg-transparent border border-[hsl(var(--primary))]/40 hover:border-[hsl(var(--primary))] hover:bg-[hsl(var(--primary))]/10 text-[hsl(var(--primary))] font-semibold rounded font-mono text-sm transition-all duration-200 active:scale-95"
            >
              [ {t("hero.viewPublications", "VIEW_PUBLICATIONS")} ]
            </Link>

            <Link
              to={getRouteForSection("projects")}
              onClick={() => onNavigate?.("projects")}
              className="px-5 py-2.5 bg-transparent border border-[hsl(var(--border))] hover:border-[hsl(var(--primary))]/50 hover:text-[hsl(var(--primary))] text-[hsl(var(--muted-foreground))] font-semibold rounded font-mono text-sm transition-all duration-200 active:scale-95"
            >
              [ {t("hero.queryProjects", "QUERY_PROJECTS")} ]
            </Link>
          </div>
        </motion.div>

        {/* Comando 4: cat socials.json */}
        <motion.div variants={itemVariants} className="space-y-2 pt-2">
          <div className="flex items-center gap-2">
            <span className="text-[hsl(var(--primary))] font-bold">
              {PROFILE_INFO.terminalPrompt}
            </span>
            <span className="text-[hsl(var(--muted))]">:</span>
            <span className="text-blue-400">~</span>
            <span className="text-[hsl(var(--foreground))]">$</span>
            <span className="text-[hsl(var(--foreground))]">
              cat socials.json
            </span>
          </div>
          <div className="pl-4 flex flex-wrap items-center gap-3">
            {socialItems.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))] border border-[hsl(var(--border))]/40 hover:border-[hsl(var(--primary))]/30 rounded bg-[hsl(var(--primary))]/5 hover:bg-[hsl(var(--primary))]/10 transition-all duration-200 hover:-translate-y-0.5"
              >
                <social.Icon className="size-4" />
                <span>{social.label}</span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Lado derecho: Arte ASCII tipo FastFetch */}
      <motion.div
        variants={itemVariants}
        className="hidden xl:flex flex-shrink-0 justify-center"
      >
        <FastFetch />
      </motion.div>
    </motion.div>
  );
};

export default HeroSection;
