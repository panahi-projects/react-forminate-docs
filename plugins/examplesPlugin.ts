import type { LoadContext, Plugin } from "@docusaurus/types";
import path from "path";

/** Compiles src/examples with plugins/exampleLoader.js, see there. */
export default function examplesPlugin({ siteDir, i18n }: LoadContext): Plugin {
  const { currentLocale, defaultLocale } = i18n;
  return {
    name: "examples",
    configureWebpack() {
      return {
        module: {
          rules: [
            {
              include: path.join(siteDir, "src/examples"),
              enforce: "pre",
              loader: path.join(siteDir, "plugins/exampleLoader.js"),
              options: {
                texts:
                  currentLocale === defaultLocale
                    ? undefined
                    : path.join(siteDir, "i18n", currentLocale, "examples"),
              },
            },
          ],
        },
      };
    },
  };
}
