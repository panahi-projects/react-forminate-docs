import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const buildDate = new Date();
const formatBuildDate = (locale: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(locale, { timeZone: "UTC", ...options }).format(
    buildDate
  );
const buildTime = { hour: "2-digit", minute: "2-digit", hourCycle: "h23" } as const;

const config: Config = {
  title: "React-Forminate",
  tagline: "The simplest way to build forms in React with built-in validation",
  favicon: "img/favicon.ico",

  // Netlify uses the defaults; .github/workflows/pages.yml overrides them.
  url: process.env.DOCS_URL || "https://react-forminate.netlify.app/",
  baseUrl: process.env.DOCS_BASE_URL || "/",
  // The GitHub Pages copy stays out of search results.
  noIndex: process.env.DOCS_NOINDEX === "true",

  // GitHub repo info
  projectName: "react-forminate-docs", // repo name
  organizationName: "panahi-projects", // GitHub username

  // Required for gh-pages deployment
  trailingSlash: false,
  deploymentBranch: "gh-pages",

  onBrokenLinks: "warn",
  onBrokenMarkdownLinks: "warn",

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en", "fa"],
    localeConfigs: {
      en: { label: "En", htmlLang: "en" },
      fa: {
        label: "Fa",
        htmlLang: "fa-IR",
        direction: "rtl",
        calendar: "persian",
      },
    },
  },

  // Read with useSiteInfo(). The date is formatted here, once, so that the
  // server and every browser show the same text.
  customFields: {
    libraryVersion: require("react-forminate/package.json").version,
    updatedAt: {
      iso: buildDate.toISOString(),
      en: `${formatBuildDate("en", { dateStyle: "medium" })}, ${formatBuildDate("en", buildTime)} UTC`,
      fa: `${formatBuildDate("fa-u-ca-persian", { day: "numeric", month: "long", year: "numeric" })}، ساعت ${formatBuildDate("fa", buildTime)} به وقت جهانی (UTC)`,
    },
  },

  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
          showLastUpdateTime: true,
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
        },
        blog: {
          blogTitle: "Blog: Building Forms in React",
          blogDescription:
            "Articles about building React forms with react-forminate: form library comparisons, schema-driven forms and validation.",
          showReadingTime: true,
          showLastUpdateTime: true,
          feedOptions: {
            type: ["rss", "atom"],
            xslt: true,
          },
          editUrl:
            "https://github.com/panahi-projects/react-forminate-docs/tree/main/",
          // Useful options to enforce blogging best practices
          onInlineTags: "warn",
          onInlineAuthors: "warn",
          onUntruncatedBlogPosts: "warn",
        },
        pages: {
          showLastUpdateTime: true,
        },
        sitemap: {
          lastmod: "date",
          changefreq: null,
          priority: null,
        },
        theme: {
          customCss: [
            // Since 1.1.0-beta.10 react-forminate ships its default styles as a CSS file
            require.resolve("react-forminate/dist/react-forminate.css"),
            // The styles of the stepper field, since 1.5.0
            require.resolve("react-forminate/dist/extras.css"),
            "./src/css/custom.css",
          ],
        },
      } satisfies Preset.Options,
    ],
  ],
  plugins: [
    require.resolve("./plugins/rawLoaderPlugin"),
    require.resolve("./plugins/llmsTxtPlugin"),
    require.resolve("./plugins/examplesPlugin"),
  ],
  themeConfig: {
    metadata: [
      {
        name: "keywords",
        content:
          "react forms, form validation, react hooks, form library, react-forminate, form components, dynamic forms",
      },
      {
        name: "description",
        content:
          "React-Forminate is a comprehensive React form library with built-in validation, dynamic fields, and customizable components for building complex forms with ease.",
      },
      // Google Search Console ownership; one token per host. Removing it unverifies the site.
      {
        name: "google-site-verification",
        content:
          process.env.DOCS_GOOGLE_VERIFICATION ||
          "CmkA8ipFKOZAT6bHyGAmanDE2A_xinbdNwS9aLFf4-I",
      },
      { property: "og:type", content: "website" },
      { property: "og:image:alt", content: "React-Forminate Logo" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:creator", content: "@PanahiProjects" },
    ],
    ogImage: "img/react-forminate-social-card.jpg",
    colorMode: {
      defaultMode: "dark",
      disableSwitch: false,
      respectPrefersColorScheme: false, // Dark until the visitor picks light
    },
    liveCodeBlock: {
      /**
       * The position of the live playground, above or under the editor
       * Possible values: "top" | "bottom"
       */
      playgroundPosition: "bottom",
    },
    image: "img/react-forminate-social-card.jpg",
    navbar: {
      title: "React-Forminate",
      logo: {
        alt: "React-Forminate Logo",
        src: "img/react-forminate-logo.svg",
      },
      items: [
        {
          type: "docSidebar",
          sidebarId: "tutorialSidebar",
          position: "left",
          label: "Document",
        },
        { to: "/examples", label: "Examples", position: "left" },
        { to: "/blog", label: "Blog", position: "left" },
        { to: "/ai", label: "AI", position: "left" },
        { to: "/changelog", label: "Changelog", position: "left" },
        { type: "localeDropdown", position: "right" },
        {
          href: "https://github.com/panahi-projects/react-forminate",
          label: "GitHub",
          position: "right",
          className: "navbar-github",
          "aria-label": "GitHub repository",
        },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "Docs",
          items: [
            {
              label: "Tutorial",
              to: "/docs/intro",
            },
          ],
        },
        {
          title: "Community",
          items: [
            {
              label: "Stack Overflow",
              href: "#",
            },
            {
              label: "Discord",
              href: "#",
            },
            {
              label: "X",
              href: "#",
            },
          ],
        },
        {
          title: "More",
          items: [
            {
              label: "Blog",
              to: "/blog",
            },
            {
              label: "GitHub",
              href: "https://github.com/panahi-projects/react-forminate",
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} My Project, Inc. All rights reserved.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
    minify: false,
  } satisfies Preset.ThemeConfig,

  // Linked here, not with @import in custom.css, which delays the first paint.
  headTags: [
    {
      tagName: "link",
      attributes: {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossorigin: "anonymous",
      },
    },
  ],
  stylesheets: [
    "https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&family=Vazirmatn:wght@100..900&display=swap",
  ],

  scripts: [
    {
      src: "https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4",
      async: true,
    },
  ],
};

export default config;
