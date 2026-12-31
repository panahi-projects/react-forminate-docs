import type { LoadContext, Plugin } from "@docusaurus/types";
import fs from "fs/promises";
import path from "path";
import { toPlainMarkdown } from "../src/ai/toPlainMarkdown";

type Doc = {
  id: string;
  title: string;
  description?: string;
  permalink: string;
  draft?: boolean;
  unlisted?: boolean;
};
type SidebarItem = {
  type: string;
  id?: string;
  label?: string;
  items?: SidebarItem[];
  link?: { type: string; id?: string };
};
type Section = { title: string; docs: Doc[] };

const CHEAT_SHEET = "src/pages/ai.md";

/**
 * Writes /llms-full.txt (the AI cheat sheet as Markdown) and /llms.txt (an
 * index of the docs in sidebar order, see https://llmstxt.org) into the build.
 */
export default function llmsTxtPlugin(context: LoadContext): Plugin {
  let sections: Section[] = [];

  return {
    name: "llms-txt",

    async allContentLoaded({ allContent }) {
      const docsContent = (allContent["docusaurus-plugin-content-docs"] as any)
        ?.default;
      const version = docsContent?.loadedVersions?.[0];
      if (!version) return;

      const byId = new Map<string, Doc>(
        version.docs
          .filter((doc: Doc) => !doc.draft && !doc.unlisted)
          .map((doc: Doc) => [doc.id, doc])
      );
      const collect = (items: SidebarItem[], into: Doc[]) => {
        for (const item of items) {
          const id = item.type === "category" ? item.link?.id : item.id;
          const doc = id && byId.get(id);
          if (doc && !into.includes(doc)) into.push(doc);
          if (item.items) collect(item.items, into);
        }
      };

      sections = [];
      const loose: Doc[] = [];
      for (const sidebar of Object.values(version.sidebars) as SidebarItem[][]) {
        for (const item of sidebar) {
          if (item.type === "category") {
            const docs: Doc[] = [];
            collect([item], docs);
            if (docs.length) sections.push({ title: item.label ?? "Docs", docs });
          } else {
            collect([item], loose);
          }
        }
      }
      if (loose.length) sections.unshift({ title: "Start here", docs: loose });
    },

    async postBuild({ outDir, siteConfig }) {
      // The files are English and live at the site root, not under /fa.
      const { currentLocale, defaultLocale } = context.i18n;
      if (currentLocale !== defaultLocale) return;

      const origin = siteConfig.url.replace(/\/$/, "");
      const site = origin + siteConfig.baseUrl;
      const url = (permalink: string) => site + permalink.replace(/^\//, "");

      const source = await fs.readFile(
        path.join(context.siteDir, CHEAT_SHEET),
        "utf8"
      );
      await fs.writeFile(
        path.join(outDir, "llms-full.txt"),
        toPlainMarkdown(source)
      );

      const link = (doc: Doc) => {
        const description = doc.description?.replace(/\s+/g, " ");
        return `- [${doc.title}](${origin}${doc.permalink})${description ? `: ${description}` : ""}`;
      };

      const index = [
        "# React-Forminate",
        "",
        "> Schema-driven forms for React. Describe a form as one schema object and render it with `<DynamicForm />`: validation, conditional fields, multi-step forms with a stepper, options from an API, requests on field events, schemas stored as JSON with their functions, grid layout and theming for any design system are built in.",
        "",
        `Agents: read [llms-full.txt](${url("/llms-full.txt")}) first. It is the complete reference in one Markdown file, with rules of thumb, every field type and prop, examples and known limits.`,
        "",
        "## For AI agents",
        "",
        `- [Cheat sheet for AI agents](${url("/llms-full.txt")}): the whole library on one page, as Markdown`,
        `- [Cheat sheet as a web page](${url("/ai")}): the same text, for people`,
        "",
        ...sections.flatMap((section) => [
          `## ${section.title}`,
          "",
          ...section.docs.map(link),
          "",
        ]),
        "## Optional",
        "",
        `- [Examples](${url("/examples")}): live forms for each topic, each with the code that runs it`,
        `- [Changelog](${url("/changelog")}): what is new in each stable release, and what to check before upgrading`,
        `- [Blog](${url("/blog")}): articles about react-forminate`,
        "- [Source code](https://github.com/panahi-projects/react-forminate): the library, its playground and its changelog",
        "- [npm package](https://www.npmjs.com/package/react-forminate)",
        "",
      ].join("\n");

      await fs.writeFile(path.join(outDir, "llms.txt"), index);
    },
  };
}
