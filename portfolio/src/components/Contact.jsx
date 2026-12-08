import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Copy, Check, GraduationCap } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { GoogleScholarIcon } from "@/components/icons/GoogleScholarIcon";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";
import { PROFILE_INFO } from "@/config/profileData";

export const Contact = () => {
  const { t } = useTranslation();
  const [copiedId, setCopiedId] = useState(null);

  const handleCopyEmail = async (id, emailAddress) => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    } catch {
      window.location.href = `mailto:${emailAddress}`;
    }
  };

  const emailChannels = [
    {
      id: "personal",
      label: t("contact.personalEmailLabel"),
      address: PROFILE_INFO.personalEmail,
      Icon: Mail,
    },
    {
      id: "academic",
      label: t("contact.academicEmailLabel"),
      address: PROFILE_INFO.academicEmail,
      Icon: GraduationCap,
    },
  ];

  const socialLinks = [
    {
      id: "linkedin",
      href: PROFILE_INFO.socials.linkedin.url,
      Icon: FaLinkedinIn,
      label: PROFILE_INFO.socials.linkedin.label,
      value: PROFILE_INFO.socials.linkedin.handle,
      color: "text-[#0077b5]",
    },
    {
      id: "github",
      href: PROFILE_INFO.socials.github.url,
      Icon: FaGithub,
      label: PROFILE_INFO.socials.github.label,
      value: PROFILE_INFO.socials.github.handle,
      color: "text-foreground",
    },
    {
      id: "scholar",
      href: PROFILE_INFO.socials.scholar.url,
      Icon: GoogleScholarIcon,
      label: PROFILE_INFO.socials.scholar.label,
      value: t("contact.publications"),
      color: "text-[#4285F4]",
    },
    {
      id: "phone",
      href: PROFILE_INFO.phoneHref,
      Icon: Phone,
      label: t("contact.phone"),
      value: PROFILE_INFO.phoneDisplay,
      color: "text-emerald-500",
    },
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
      className="w-full h-full flex flex-col justify-center font-mono"
    >
      <div className="w-full max-w-4xl mx-auto space-y-7 text-sm sm:text-base">
        {/* Bloque 1: Perfiles profesionales y teléfono */}
        <motion.div variants={itemVariants}>
          <div className="text-[hsl(var(--muted-foreground))] mb-4">
            {t("contact.subtitle")}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target={link.href.startsWith("tel:") ? undefined : "_blank"}
                rel={
                  link.href.startsWith("tel:")
                    ? undefined
                    : "noopener noreferrer"
                }
                className="flex items-center gap-4 p-4 border border-[hsl(var(--primary))]/20 rounded-lg hover:border-[hsl(var(--primary))]/50 hover:bg-[hsl(var(--primary))]/5 transition-all duration-300 group"
              >
                <div className="p-3 bg-[hsl(var(--primary))]/10 rounded-md group-hover:bg-[hsl(var(--primary))]/20 transition-colors">
                  <link.Icon className={cn("size-5", link.color)} />
                </div>
                <div>
                  <div className="text-[hsl(var(--muted-foreground))] text-xs uppercase tracking-wider">
                    {link.label}
                  </div>
                  <div className="text-[hsl(var(--foreground))] font-semibold group-hover:text-[hsl(var(--primary))] transition-colors">
                    {link.value}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </motion.div>

        {/* Bloque 2: Correo personal y correo institucional UIS */}
        <motion.div variants={itemVariants}>
          <div className="mb-3 flex items-center gap-2 text-xs sm:text-sm">
            <span className="text-[hsl(var(--primary))] font-bold">
              {PROFILE_INFO.terminalPrompt}
            </span>
            <span className="text-[hsl(var(--muted))]">:~$</span>
            <span className="text-[hsl(var(--foreground))]">
              grep -i &quot;email&quot; contact.conf
            </span>
          </div>

          <div className="space-y-3">
            {emailChannels.map((channel) => {
              const isCopied = copiedId === channel.id;
              return (
                <div
                  key={channel.id}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 border border-[hsl(var(--primary))]/20 rounded-lg bg-[hsl(var(--primary))]/5"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <channel.Icon className="size-5 text-[hsl(var(--primary))] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[hsl(var(--muted-foreground))] text-xs uppercase tracking-wider">
                        {channel.label}
                      </div>
                      <a
                        href={`mailto:${channel.address}`}
                        className="text-[hsl(var(--foreground))] font-semibold hover:text-[hsl(var(--primary))] transition-colors break-all text-xs sm:text-sm"
                      >
                        {channel.address}
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-2 w-full sm:w-auto shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyEmail(channel.id, channel.address)
                      }
                      className={cn(
                        "flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2 border rounded-md transition-all duration-200 text-xs sm:text-sm cursor-pointer",
                        isCopied
                          ? "border-emerald-500/50 text-emerald-500 bg-emerald-500/10"
                          : "border-[hsl(var(--primary))]/30 text-[hsl(var(--foreground))] hover:border-[hsl(var(--primary))] hover:bg-[hsl(var(--primary))]/10"
                      )}
                    >
                      {isCopied ? (
                        <>
                          <Check className="size-3.5" />
                          <span>{t("contact.copied")}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="size-3.5" />
                          <span>{t("contact.copy")}</span>
                        </>
                      )}
                    </button>

                    <a
                      href={`mailto:${channel.address}`}
                      className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2 bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] rounded-md hover:brightness-110 transition-colors text-xs sm:text-sm font-semibold"
                    >
                      <span>{t("contact.sendEmail")}</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Pie de ubicación */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center gap-2 text-[hsl(var(--muted-foreground))] text-xs sm:text-sm border-t border-[hsl(var(--primary))]/20 pt-4"
        >
          <MapPin className="size-4 text-[hsl(var(--primary))]" />
          <span>
            {t("contact.basedIn")}{" "}
            <strong className="text-[hsl(var(--foreground))]">
              {t("contact.locationValue")}
            </strong>
          </span>
          <span className="mx-1 opacity-50 hidden sm:inline">|</span>
          <span className="hidden sm:inline">{t("contact.remote")}</span>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Contact;
