import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const CURRENT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(CURRENT_DIR, "..");
const DIST_DIR = path.join(PROJECT_ROOT, "dist");
const EN_LOCALE_PATH = path.join(PROJECT_ROOT, "src", "locales", "en.json");
const SITE_BASE_URL = "https://justbeingluis.github.io/portfolio";

const STATIC_SECTION_ROUTES = [
  { sectionKey: "about", slug: "about" },
  { sectionKey: "publications", slug: "publications" },
  { sectionKey: "skills", slug: "skills" },
  { sectionKey: "projects", slug: "projects" },
  { sectionKey: "contact", slug: "contact" },
];

const escapeHtmlAttr = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const replaceMetaContent = (html, attrType, attrName, newContent) => {
  const escaped = escapeHtmlAttr(newContent);
  const pattern = new RegExp(
    `(<meta\\s+[^>]*${attrType}="${attrName}"[^>]*content=")[^"]*("[^>]*>)`,
    "i"
  );
  return html.replace(pattern, `$1${escaped}$2`);
};

const injectRouteSeo = (
  baseHtml,
  { title, description, canonicalUrl, robotsContent }
) => {
  let updatedHtml = baseHtml.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtmlAttr(title)}</title>`
  );

  updatedHtml = replaceMetaContent(
    updatedHtml,
    "name",
    "description",
    description
  );
  updatedHtml = replaceMetaContent(
    updatedHtml,
    "name",
    "robots",
    robotsContent
  );
  updatedHtml = replaceMetaContent(updatedHtml, "property", "og:title", title);
  updatedHtml = replaceMetaContent(
    updatedHtml,
    "property",
    "og:description",
    description
  );
  updatedHtml = replaceMetaContent(
    updatedHtml,
    "property",
    "og:url",
    canonicalUrl
  );
  updatedHtml = replaceMetaContent(
    updatedHtml,
    "name",
    "twitter:title",
    title
  );
  updatedHtml = replaceMetaContent(
    updatedHtml,
    "name",
    "twitter:description",
    description
  );

  updatedHtml = updatedHtml.replace(
    /(<link\s+[^>]*rel="canonical"[^>]*href=")[^"]*("[^>]*>)/i,
    `$1${escapeHtmlAttr(canonicalUrl)}$2`
  );

  return updatedHtml;
};

const generateStaticSeoPages = async () => {
  const [baseHtml, rawLocale] = await Promise.all([
    readFile(path.join(DIST_DIR, "index.html"), "utf-8"),
    readFile(EN_LOCALE_PATH, "utf-8"),
  ]);

  const localeData = JSON.parse(rawLocale);
  const seoDictionary = localeData.seo || {};

  for (const route of STATIC_SECTION_ROUTES) {
    const routeSeo = seoDictionary[route.sectionKey];
    if (!routeSeo) continue;

    const canonicalUrl = `${SITE_BASE_URL}/${route.slug}`;
    const routeHtml = injectRouteSeo(baseHtml, {
      title: routeSeo.title,
      description: routeSeo.description,
      canonicalUrl,
      robotsContent: "index, follow",
    });

    const routeDir = path.join(DIST_DIR, route.slug);
    await mkdir(routeDir, { recursive: true });

    // Genera tanto /<slug>.html (200 directo sin barra final en GitHub Pages)
    // como /<slug>/index.html (200 directo con barra final)
    await Promise.all([
      writeFile(path.join(DIST_DIR, `${route.slug}.html`), routeHtml, "utf-8"),
      writeFile(path.join(routeDir, "index.html"), routeHtml, "utf-8"),
    ]);
  }

  const notFoundSeo = seoDictionary.notFound || {
    title: "404 Path Not Found — Luis Toscano-Palomino",
    description: "The requested path does not exist.",
  };

  const notFoundHtml = injectRouteSeo(baseHtml, {
    title: notFoundSeo.title,
    description: notFoundSeo.description,
    canonicalUrl: `${SITE_BASE_URL}/`,
    robotsContent: "noindex, follow",
  });

  await writeFile(path.join(DIST_DIR, "404.html"), notFoundHtml, "utf-8");
  console.log(
    `[postbuild-seo] Generadas ${STATIC_SECTION_ROUTES.length} rutas estáticas HTTP 200 y 404.html en dist/`
  );
};

generateStaticSeoPages();
