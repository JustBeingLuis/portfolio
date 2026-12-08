import { motion } from "motion/react";
import { BookOpen, ExternalLink, FileText } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import { GoogleScholarIcon } from "@/components/icons/GoogleScholarIcon";
import { PROFILE_INFO, PUBLICATIONS_DATA } from "@/config/profileData";

export const Publications = () => {
  const { t } = useTranslation();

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

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full flex flex-col gap-5"
    >
      {/* Encabezado de sección con acceso a Google Scholar */}
      <motion.div
        variants={itemVariants}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl bg-[hsl(var(--card))]/60 border border-[hsl(var(--border))]/40"
      >
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <BookOpen className="size-5 text-[hsl(var(--primary))]" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[hsl(var(--primary))]">
              {PUBLICATIONS_DATA.length} {t("publications.totalCount")}
            </span>
          </div>
          <p className="text-sm text-[hsl(var(--muted-foreground))] max-w-2xl">
            {t("publications.subtitle")}
          </p>
        </div>

        <a
          href={PROFILE_INFO.socials.scholar.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-mono text-xs font-semibold bg-[hsl(var(--primary))]/10 text-[hsl(var(--primary))] border border-[hsl(var(--primary))]/30 hover:bg-[hsl(var(--primary))] hover:text-[hsl(var(--primary-foreground))] transition-all duration-200 shrink-0"
        >
          <GoogleScholarIcon className="size-4" />
          <span>{t("publications.actions.scholarProfile")}</span>
          <ExternalLink className="size-3.5" />
        </a>
      </motion.div>

      {/* Lista de artículos científicos */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {PUBLICATIONS_DATA.map((pub) => {
          const isConference = pub.type === "conference";

          return (
            <motion.article
              key={pub.id}
              variants={itemVariants}
              className="flex flex-col justify-between p-5 sm:p-6 rounded-xl bg-[hsl(var(--card))]/50 border border-[hsl(var(--border))]/40 hover:border-[hsl(var(--primary))]/40 transition-all duration-300"
            >
              <div>
                {/* Metadatos superiores: sede, tipo y año */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-[hsl(var(--primary))]/15 text-[hsl(var(--primary))] border border-[hsl(var(--primary))]/25">
                    {pub.shortVenue}
                  </span>
                  <span
                    className={`font-mono text-[11px] px-2 py-0.5 rounded border ${
                      isConference
                        ? "text-emerald-500 bg-emerald-500/10 border-emerald-500/25"
                        : "text-sky-400 bg-sky-500/10 border-sky-500/25"
                    }`}
                  >
                    {t(`publications.types.${pub.type}`)}
                  </span>
                </div>

                {/* Título oficial del artículo */}
                <h3 className="text-base sm:text-lg font-bold text-[hsl(var(--foreground))] leading-snug mb-2">
                  {pub.title}
                </h3>

                {/* Lista de autores resaltando a L. Toscano-Palomino */}
                <p className="text-xs sm:text-sm font-mono text-[hsl(var(--muted-foreground))] mb-2">
                  {pub.authors.map((author, index) => {
                    const isHighlighted = author === pub.highlightAuthor;
                    return (
                      <span key={author}>
                        <span
                          className={
                            isHighlighted
                              ? "text-[hsl(var(--primary))] font-bold underline underline-offset-4"
                              : ""
                          }
                        >
                          {author}
                        </span>
                        {index < pub.authors.length - 1 ? ", " : ""}
                      </span>
                    );
                  })}
                </p>

                {/* Nombre completo de la conferencia / preprint */}
                <p className="text-xs italic text-[hsl(var(--muted-foreground))]/90 mb-3">
                  {pub.venue}
                  {pub.doi ? ` · DOI: ${pub.doi}` : ""}
                </p>

                {/* Resumen traducido */}
                <p className="text-xs sm:text-sm text-[hsl(var(--muted-foreground))] leading-relaxed mb-4">
                  {t(`publications.items.${pub.id}.summary`)}
                </p>
              </div>

              <div>
                {/* Etiquetas temáticas */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {pub.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-[11px] font-mono rounded bg-[hsl(var(--background))]/70 text-[hsl(var(--muted-foreground))] border border-[hsl(var(--border))]/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Acciones verificadas: DOI / arXiv / Código */}
                <div className="pt-3 border-t border-[hsl(var(--border))]/30 flex flex-wrap gap-2.5">
                  {pub.doiUrl && (
                    <a
                      href={pub.doiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-mono text-xs font-semibold text-[hsl(var(--primary))] border border-[hsl(var(--primary))]/40 hover:bg-[hsl(var(--primary))] hover:text-[hsl(var(--primary-foreground))] transition-colors"
                    >
                      <FileText className="size-3.5" />
                      <span>[ {t("publications.actions.viewDoi")} ]</span>
                    </a>
                  )}

                  {pub.arxivUrl && (
                    <a
                      href={pub.arxivUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-mono text-xs font-semibold text-[hsl(var(--primary))] border border-[hsl(var(--primary))]/40 hover:bg-[hsl(var(--primary))] hover:text-[hsl(var(--primary-foreground))] transition-colors"
                    >
                      <FileText className="size-3.5" />
                      <span>[ {t("publications.actions.viewArxiv")} ]</span>
                    </a>
                  )}

                  {pub.codeUrl && (
                    <a
                      href={pub.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-mono text-xs font-semibold text-[hsl(var(--foreground))] border border-[hsl(var(--border))] hover:border-[hsl(var(--primary))]/50 hover:text-[hsl(var(--primary))] transition-colors"
                    >
                      <FaGithub className="size-3.5" />
                      <span>[ {t("publications.actions.viewCode")} ]</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </motion.div>
  );
};

export default Publications;
