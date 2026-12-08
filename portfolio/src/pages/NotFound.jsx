import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useDocumentSeo } from "@/lib/useDocumentSeo";

export const NotFound = () => {
  const { t } = useTranslation();
  useDocumentSeo("notFound", { noIndex: true });

  return (
    <div className="relative min-h-screen bg-background flex flex-col items-center justify-center px-4 overflow-hidden">
      <div className="gradient-mesh" aria-hidden="true" />
      <div className="grid-overlay" aria-hidden="true" />

      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="text-8xl sm:text-9xl font-mono font-bold text-primary mb-4">
          404
        </div>
        <p className="text-xl text-foreground font-semibold mb-2">
          {t("notFound.title", "Path not found")}
        </p>
        <p className="text-muted-foreground text-center max-w-md mb-8 text-sm sm:text-base">
          {t(
            "notFound.description",
            "The directory or page you are looking for does not exist or has been moved."
          )}
        </p>
        <Link
          to="/"
          className="accent-button inline-flex items-center gap-2 text-sm font-mono"
        >
          <ArrowLeft className="size-4" />
          {t("notFound.backHome", "Back to Home")}
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
