import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Terminal } from "lucide-react";
import { PROFILE_INFO } from "@/config/profileData";

export const StatusBar = ({ activeSection, onOpenCommandPalette }) => {
  const { t, i18n } = useTranslation();
  const [currentTime, setCurrentTime] = useState("");

  const shortcutLabel = useMemo(() => {
    if (typeof navigator === "undefined") return "Ctrl+K";
    return /Mac|iPhone|iPad|iPod/i.test(
      navigator.platform || navigator.userAgent
    )
      ? "⌘K"
      : "Ctrl+K";
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      );
    };

    updateTime();
    const intervalId = setInterval(updateTime, 60000);
    return () => clearInterval(intervalId);
  }, []);

  const currentLangCode = (i18n.resolvedLanguage || i18n.language || "en")
    .substring(0, 2)
    .toUpperCase();

  return (
    <div className="terminal-statusbar">
      {/* Izquierda: Sección activa */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 text-[hsl(var(--primary))] font-bold bg-[hsl(var(--primary)/0.15)] px-2 py-1 rounded">
          <Terminal size={14} />
          <span>[section: {activeSection || "hero"}]</span>
        </div>
        <span className="hidden md:inline text-[10px] text-emerald-500 font-semibold">
          ● {t("terminal.status.ready", "READY")}
        </span>
      </div>

      {/* Centro: Identidad unificada */}
      <div className="hidden sm:block text-[hsl(var(--muted-foreground))]">
        {PROFILE_INFO.terminalPrompt} ~ {new Date().getFullYear()}
      </div>

      {/* Derecha: Acceso a Paleta de Comandos, idioma y reloj */}
      <div className="flex items-center gap-4 text-[hsl(var(--muted-foreground))]">
        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="flex items-center gap-1.5 hover:text-[hsl(var(--primary))] transition-colors group cursor-pointer"
          title={t("terminal.title")}
        >
          <span className="hidden sm:inline text-xs">{t("terminal.title")}</span>
          <kbd className="font-mono text-[11px] px-1.5 py-0.5 rounded-md bg-[hsl(var(--muted)/0.2)] border border-[hsl(var(--border))] group-hover:border-[hsl(var(--primary)/0.5)]">
            {shortcutLabel}
          </kbd>
        </button>

        <div className="flex items-center gap-2 border-l border-[hsl(var(--border))] pl-4">
          <span className="uppercase text-xs font-bold text-[hsl(var(--foreground))]">
            {currentLangCode}
          </span>
          <span>{currentTime}</span>
        </div>
      </div>
    </div>
  );
};

export default StatusBar;
