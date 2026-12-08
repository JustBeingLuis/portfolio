import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import reposData from "@/../data/repos.json";
import { FaGithub } from "react-icons/fa";
import {
  Terminal,
  FolderOpen,
  FileCode,
  ChevronRight,
  ExternalLink,
  FileText,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";
import { PROJECTS_METADATA } from "@/config/profileData";

export const Projects = () => {
  const { t } = useTranslation();
  const [failedBanners, setFailedBanners] = useState({});

  // Une los datos crudos de GitHub con la curaduría editorial y ordena 1..8
  const enrichedRepos = useMemo(() => {
    return reposData
      .filter((repo) => Boolean(PROJECTS_METADATA[repo.name]))
      .map((repo) => {
        const meta = PROJECTS_METADATA[repo.name];
        const combinedStack = Array.from(
          new Set([...(meta.extraStack || []), ...(repo.languages || [])])
        );

        return {
          ...repo,
          i18nKey: meta.i18nKey,
          displayName: meta.displayName || repo.name.replace(/-/g, " "),
          featured: Boolean(meta.featured),
          order: meta.order ?? 99,
          demoUrl: meta.demoUrl || repo.homepage || null,
          apiRepoUrl: meta.apiRepoUrl || null,
          paperUrl: meta.paperUrl || null,
          stack: combinedStack,
        };
      })
      .sort((a, b) => a.order - b.order);
  }, []);

  const [selectedRepoName, setSelectedRepoName] = useState(
    () => enrichedRepos[0]?.name || ""
  );

  const selectedRepo =
    enrichedRepos.find((repo) => repo.name === selectedRepoName) ||
    enrichedRepos[0];

  const handleBannerError = (repoName) => {
    setFailedBanners((prev) => ({ ...prev, [repoName]: true }));
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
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

  const translatedDescription = selectedRepo?.i18nKey
    ? t(
        `projects.items.${selectedRepo.i18nKey}.description`,
        selectedRepo.description || t("projects.noDescription")
      )
    : selectedRepo?.description || t("projects.noDescription");

  const showBanner =
    Boolean(selectedRepo?.image_url) &&
    !failedBanners[selectedRepo?.name];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full h-full flex flex-col md:flex-row bg-[hsl(var(--card))]/40 border border-[hsl(var(--border))]/40 rounded-xl overflow-hidden min-h-[500px]"
    >
      {/* Columna izquierda: Árbol de directorios ~/projects */}
      <motion.div
        variants={itemVariants}
        className="w-full md:w-1/3 border-b md:border-b-0 md:border-r border-[hsl(var(--border))]/40 flex flex-col bg-[hsl(var(--muted))]/15"
      >
        <div className="px-4 py-3 border-b border-[hsl(var(--border))]/40 flex items-center justify-between bg-[hsl(var(--card))]/50">
          <div className="flex items-center gap-2">
            <FolderOpen className="size-4 text-[hsl(var(--primary))]" />
            <span className="text-sm font-mono font-bold text-[hsl(var(--foreground))]">
              ~/projects
            </span>
          </div>
          <span className="text-xs font-mono text-[hsl(var(--muted-foreground))]">
            ({enrichedRepos.length})
          </span>
        </div>

        <div className="p-2 flex-grow overflow-y-auto font-mono text-xs sm:text-sm max-h-[260px] md:max-h-[600px]">
          {enrichedRepos.map((repo) => {
            const isSelected = selectedRepo?.name === repo.name;
            return (
              <button
                key={repo.name}
                type="button"
                onClick={() => setSelectedRepoName(repo.name)}
                className={cn(
                  "w-full text-left px-3 py-2.5 my-0.5 flex items-center gap-2 rounded-md transition-all duration-200 cursor-pointer",
                  isSelected
                    ? "bg-[hsl(var(--primary))]/20 text-[hsl(var(--primary))] font-bold shadow-sm"
                    : "text-[hsl(var(--muted-foreground))] hover:bg-black/5 dark:hover:bg-white/5 hover:text-[hsl(var(--foreground))]"
                )}
              >
                {isSelected ? (
                  <ChevronRight className="size-3.5 shrink-0 text-[hsl(var(--primary))]" />
                ) : (
                  <FileCode className="size-3.5 shrink-0 opacity-60" />
                )}
                <span className="truncate">{repo.displayName}</span>
                {repo.featured && !isSelected && (
                  <span className="ml-auto text-[10px] text-[hsl(var(--primary))]/80">
                    ★
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Columna derecha: Detalle del proyecto seleccionado */}
      <motion.div
        variants={itemVariants}
        className="w-full md:w-2/3 flex flex-col relative bg-transparent"
      >
        <div className="px-4 py-3 border-b border-[hsl(var(--border))]/40 flex items-center gap-2 bg-white/50 dark:bg-black/20">
          <Terminal className="size-4 text-[hsl(var(--muted-foreground))]" />
          <span className="text-xs sm:text-sm font-mono text-[hsl(var(--muted-foreground))] truncate">
            cat ~/projects/{selectedRepo?.name.toLowerCase()}/README.md
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedRepo?.name}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="p-6 md:p-8 flex-grow flex flex-col"
          >
            <div className="mb-5">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[hsl(var(--foreground))]">
                  {selectedRepo?.displayName}
                </h3>
                {selectedRepo?.featured && (
                  <span className="text-xs font-mono text-[hsl(var(--primary))] border border-[hsl(var(--primary))]/25 px-2.5 py-0.5 rounded-md bg-[hsl(var(--primary))]/10">
                    {t("projects.featured")}
                  </span>
                )}
              </div>
              <p className="text-xs font-mono text-[hsl(var(--muted-foreground))]">
                JustBeingLuis/{selectedRepo?.name}
              </p>
            </div>

            <div className="mb-6 flex-grow">
              {showBanner && (
                <div className="mb-4 w-full rounded-lg overflow-hidden border border-[hsl(var(--border))]/40">
                  <img
                    src={selectedRepo.image_url}
                    alt={`${selectedRepo.displayName} banner`}
                    className="w-full max-h-56 object-cover"
                    onError={() => handleBannerError(selectedRepo.name)}
                  />
                </div>
              )}
              <p className="text-sm sm:text-base text-[hsl(var(--muted-foreground))] leading-relaxed font-mono">
                {translatedDescription}
              </p>
            </div>

            {/* Stack tecnológico combinado */}
            <div className="mb-6">
              <div className="text-xs sm:text-sm font-mono text-[hsl(var(--muted-foreground))] mb-2.5 flex items-center gap-2">
                <span className="text-[hsl(var(--primary))] font-bold">&gt;</span>
                <span>stack --list</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedRepo?.stack?.length > 0 ? (
                  selectedRepo.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-mono text-[hsl(var(--foreground))] bg-[hsl(var(--card))] border border-[hsl(var(--border))]/50 rounded-md shadow-sm"
                    >
                      {tech}
                    </span>
                  ))
                ) : (
                  <span className="text-xs font-mono text-[hsl(var(--muted-foreground))]">
                    {t("projects.noTechStack")}
                  </span>
                )}
              </div>
            </div>

            {/* Botones de acción: Código, Código API, Demo y Paper */}
            <div className="mt-auto pt-5 border-t border-[hsl(var(--border))]/40 flex flex-wrap gap-3">
              {selectedRepo?.html_url && (
                <a
                  href={selectedRepo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 font-mono text-xs sm:text-sm font-semibold text-[hsl(var(--primary))] hover:text-[hsl(var(--primary-foreground))] border border-[hsl(var(--primary))]/50 hover:border-[hsl(var(--primary))] hover:bg-[hsl(var(--primary))] transition-all duration-200 rounded-md"
                >
                  <span>[ {t("projects.source")} ]</span>
                  <FaGithub className="size-4" />
                </a>
              )}

              {selectedRepo?.apiRepoUrl && (
                <a
                  href={selectedRepo.apiRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 font-mono text-xs sm:text-sm font-semibold text-[hsl(var(--foreground))] hover:text-[hsl(var(--primary))] border border-[hsl(var(--border))] hover:border-[hsl(var(--primary))]/50 transition-all duration-200 rounded-md"
                >
                  <span>[ {t("projects.apiSource")} ]</span>
                  <FaGithub className="size-4" />
                </a>
              )}

              {selectedRepo?.demoUrl && (
                <a
                  href={selectedRepo.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 font-mono text-xs sm:text-sm font-semibold text-emerald-500 hover:text-white border border-emerald-500/40 hover:bg-emerald-600 transition-all duration-200 rounded-md"
                >
                  <span>[ {t("projects.liveDemo")} ]</span>
                  <ExternalLink className="size-4" />
                </a>
              )}

              {selectedRepo?.paperUrl && (
                <a
                  href={selectedRepo.paperUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 font-mono text-xs sm:text-sm font-semibold text-sky-400 hover:text-white border border-sky-500/40 hover:bg-sky-600 transition-all duration-200 rounded-md"
                >
                  <span>[ {t("projects.readPaper")} ]</span>
                  <FileText className="size-4" />
                </a>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

export default Projects;
