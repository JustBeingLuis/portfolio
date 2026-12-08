import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getCanonicalUrl } from "@/config/profileData";

const setMetaTag = (selector, attributeName, attributeValue, content) => {
  if (typeof document === "undefined") return;
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attributeName, attributeValue);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
};

const setCanonicalLink = (href) => {
  if (typeof document === "undefined") return;
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
};

export const useDocumentSeo = (sectionKey, options = {}) => {
  const { noIndex = false } = options;
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const pageTitle = t(`seo.${sectionKey}.title`);
    const pageDescription = t(`seo.${sectionKey}.description`);
    const canonicalUrl = getCanonicalUrl(sectionKey);

    document.title = pageTitle;
    setMetaTag('meta[name="description"]', "name", "description", pageDescription);
    setMetaTag(
      'meta[name="robots"]',
      "name",
      "robots",
      noIndex ? "noindex, follow" : "index, follow"
    );

    setMetaTag('meta[property="og:title"]', "property", "og:title", pageTitle);
    setMetaTag(
      'meta[property="og:description"]',
      "property",
      "og:description",
      pageDescription
    );
    setMetaTag('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', "name", "twitter:title", pageTitle);
    setMetaTag(
      'meta[name="twitter:description"]',
      "name",
      "twitter:description",
      pageDescription
    );

    if (!noIndex) {
      setCanonicalLink(canonicalUrl);
    }
  }, [sectionKey, noIndex, t, i18n.resolvedLanguage]);
};
