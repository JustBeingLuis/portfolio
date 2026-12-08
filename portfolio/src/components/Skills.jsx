import { motion } from "motion/react";
import { Code, FlaskConical, Wrench, Database } from "lucide-react";
import {
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaPython,
  FaGithub,
  FaRProject,
  FaFigma,
  FaHtml5,
  FaNodeJs,
  FaDocker,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiMongodb,
  SiPostgresql,
  SiTypescript,
  SiPytorch,
  SiTensorflow,
  SiOpencv,
  SiDjango,
} from "react-icons/si";
import { MatlabIcon } from "@/components/icons/MatlabIcon";
import { VscodeIcon } from "@/components/icons/VscodeIcon";
import { useTranslation } from "react-i18next";

const ICON_MAP = {
  React: FaReact,
  TypeScript: SiTypescript,
  JavaScript: FaJsSquare,
  "Tailwind CSS": SiTailwindcss,
  HTML: FaHtml5,
  CSS: FaCss3Alt,
  Python: FaPython,
  PyTorch: SiPytorch,
  TensorFlow: SiTensorflow,
  OpenCV: SiOpencv,
  MATLAB: MatlabIcon,
  R: FaRProject,
  Django: SiDjango,
  "Node.js / Express": FaNodeJs,
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  Docker: FaDocker,
  "Git/GitHub": FaGithub,
  "VS Code": VscodeIcon,
  Figma: FaFigma,
};

const FRONTEND_STACK = [
  "React",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "HTML",
  "CSS",
];

const BACKEND_STACK = ["Django", "Node.js / Express", "PostgreSQL", "MongoDB"];

const ENV_STACK = ["Docker", "Git/GitHub", "VS Code", "Figma"];

const COMPUTE_BAR_HEIGHTS = [14, 20, 11, 18, 22, 13, 19, 15];

export const Skills = () => {
  const { t } = useTranslation();

  const researchItems = [
    { name: "Python", desc: t("skills.modules.research.python") },
    { name: "PyTorch", desc: t("skills.modules.research.pytorch") },
    { name: "TensorFlow", desc: t("skills.modules.research.tensorflow") },
    { name: "OpenCV", desc: t("skills.modules.research.opencv") },
    { name: "MATLAB", desc: t("skills.modules.research.matlab") },
    { name: "R", desc: t("skills.modules.research.r") },
  ];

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
      className="w-full flex flex-col justify-center h-full gap-4"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-auto gap-4 sm:gap-5">
        {/* Módulo 1: Frontend (ocupa 2 columnas) */}
        <motion.div
          variants={itemVariants}
          className="md:col-span-2 relative group overflow-hidden bg-[hsl(var(--card))]/40 border border-[hsl(var(--border))]/40 rounded-xl"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--primary))]/5 to-transparent pointer-events-none" />
          <div className="p-4 sm:p-6 h-full flex flex-col justify-between">
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Code className="size-5 text-[hsl(var(--primary))]" />
                  <h3 className="text-lg sm:text-xl font-bold text-[hsl(var(--foreground))]">
                    {t("skills.modules.frontend.title")}
                  </h3>
                </div>
                <span className="flex items-center gap-1.5 text-xs font-mono text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {t("skills.modules.frontend.status")}
                </span>
              </div>
              <p className="text-sm text-[hsl(var(--muted-foreground))]">
                {t("skills.modules.frontend.desc")}
              </p>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 mt-3">
              {FRONTEND_STACK.map((tech) => {
                const Icon = ICON_MAP[tech];
                return (
                  <div
                    key={tech}
                    className="flex flex-col items-center gap-2 p-3 rounded-lg border border-[hsl(var(--border))]/40 bg-[hsl(var(--card))]/50 hover:bg-[hsl(var(--primary))]/10 hover:border-[hsl(var(--primary))]/40 transition-colors"
                  >
                    <Icon className="text-2xl text-[hsl(var(--muted-foreground))] group-hover:text-[hsl(var(--primary))] transition-colors" />
                    <span className="text-[10px] font-mono text-[hsl(var(--muted-foreground))] text-center leading-tight">
                      {tech}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Módulo 2: Datos, IA e Investigación (ocupa 1 columna y 2 filas) */}
        <motion.div
          variants={itemVariants}
          className="md:row-span-2 relative group overflow-hidden bg-[hsl(var(--card))]/40 border border-[hsl(var(--border))]/40 rounded-xl"
        >
          <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[hsl(var(--primary))]/30 via-transparent to-transparent group-hover:opacity-40 transition-opacity duration-700" />
          <div className="p-4 sm:p-6 h-full flex flex-col justify-between">
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-1.5">
                <FlaskConical className="size-5 text-[hsl(var(--primary))]" />
                <h3 className="text-lg sm:text-xl font-bold text-[hsl(var(--foreground))]">
                  {t("skills.modules.research.title")}
                </h3>
              </div>
              <p className="text-sm text-[hsl(var(--muted-foreground))]">
                {t("skills.modules.research.desc")}
              </p>
            </div>

            <div className="flex flex-col gap-2.5 my-2">
              {researchItems.map((tech) => {
                const Icon = ICON_MAP[tech.name];
                return (
                  <div
                    key={tech.name}
                    className="flex items-center gap-3 p-2.5 rounded-lg border border-[hsl(var(--border))]/50 bg-background/50 hover:border-[hsl(var(--primary))]/50 transition-all group/item"
                  >
                    <div className="p-2 rounded bg-[hsl(var(--primary))]/10 group-hover/item:bg-[hsl(var(--primary))]/20 transition-colors shrink-0">
                      <Icon className="text-lg text-[hsl(var(--primary))]" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs sm:text-sm font-bold text-[hsl(var(--foreground))]">
                        {tech.name}
                      </h4>
                      <p className="text-[10px] text-[hsl(var(--muted-foreground))] font-mono truncate">
                        {tech.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-between text-xs font-mono text-[hsl(var(--muted-foreground))] border-t border-[hsl(var(--border))]/50 pt-3">
              <span>{t("skills.modules.research.cpu")}</span>
              <div className="flex items-end gap-1 h-5">
                {COMPUTE_BAR_HEIGHTS.map((peakHeight, index) => (
                  <motion.div
                    key={index}
                    animate={{ height: [6, peakHeight, 6] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: index * 0.12,
                    }}
                    className="w-1 bg-[hsl(var(--primary))]/50 rounded-full"
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Módulo 3: Backend y Bases de Datos */}
        <motion.div
          variants={itemVariants}
          className="relative group bg-[hsl(var(--card))]/40 border border-[hsl(var(--border))]/40 rounded-xl"
        >
          <div className="p-4 sm:p-6 h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <Database className="size-5 text-[hsl(var(--primary))]" />
                <h3 className="text-lg sm:text-xl font-bold text-[hsl(var(--foreground))]">
                  {t("skills.modules.backend.title")}
                </h3>
              </div>
              <p className="text-sm text-[hsl(var(--muted-foreground))]">
                {t("skills.modules.backend.desc")}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-4">
              {BACKEND_STACK.map((tech) => {
                const Icon = ICON_MAP[tech];
                return (
                  <div
                    key={tech}
                    className="flex items-center justify-between gap-2 p-2.5 rounded-lg border border-[hsl(var(--border))]/40 bg-[hsl(var(--card))]/40 hover:border-[hsl(var(--primary))]/40 transition-colors"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Icon className="text-base text-[hsl(var(--primary))] shrink-0" />
                      <span className="text-xs font-mono text-[hsl(var(--foreground))] truncate">
                        {tech}
                      </span>
                    </div>
                    <span className="text-[9px] font-mono text-emerald-500 px-1.5 py-0.5 rounded border border-emerald-500/20 bg-emerald-500/10 shrink-0">
                      {t("skills.modules.backend.status")}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Módulo 4: Entorno y DevOps */}
        <motion.div
          variants={itemVariants}
          className="relative group bg-[hsl(var(--card))]/40 border border-[hsl(var(--border))]/40 rounded-xl"
        >
          <div className="p-4 sm:p-6 h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <Wrench className="size-5 text-[hsl(var(--primary))]" />
                <h3 className="text-lg sm:text-xl font-bold text-[hsl(var(--foreground))]">
                  {t("skills.modules.env.title")}
                </h3>
              </div>
              <p className="text-sm text-[hsl(var(--muted-foreground))]">
                {t("skills.modules.env.desc")}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-4">
              {ENV_STACK.map((tech) => {
                const Icon = ICON_MAP[tech];
                return (
                  <div
                    key={tech}
                    title={tech}
                    className="flex flex-col items-center justify-center gap-2 p-3 rounded-lg border border-[hsl(var(--border))]/40 bg-black/5 dark:bg-black/20 hover:border-[hsl(var(--primary))]/40 transition-colors"
                  >
                    <Icon className="text-2xl text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))] transition-colors" />
                    <span className="text-[10px] font-mono text-[hsl(var(--muted-foreground))] text-center leading-tight">
                      {tech}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Skills;
