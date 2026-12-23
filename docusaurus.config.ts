import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: "React-Forminate | Modern React Form Library",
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
      fa: { label: "Fa", htmlLang: "fa-IR", direction: "rtl" },
    },
  },

  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ["rss", "atom"],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            "https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/",
          // Useful options to enforce blogging best practices
          onInlineTags: "warn",
          onInlineAuthors: "warn",
          onUntruncatedBlogPosts: "warn",
        },
        theme: {
          customCss: [
            // Since 1.1.0-beta.10 react-forminate ships its default styles as a CSS file
            require.resolve("react-forminate/dist/react-forminate.css"),
            "./src/css/custom.css",
          ],
        },
      } satisfies Preset.Options,
    ],
  ],
  plugins: [
    require.resolve("./plugins/rawLoaderPlugin"),
    require.resolve("./plugins/llmsTxtPlugin"),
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
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_US" },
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
        { to: "/blog", label: "Blog", position: "left" },
        { to: "/ai", label: "AI", position: "left" },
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

  scripts: [
    {
      src: "https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4",
      async: true,
    },
  ],
};

export default config;
