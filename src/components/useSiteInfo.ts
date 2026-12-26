import useDocusaurusContext from "@docusaurus/useDocusaurusContext";

type SiteInfo = {
  /** The installed react-forminate version. */
  libraryVersion: string;
  /** The time of the build, as ISO text and formatted per locale. */
  updatedAt: { iso: string } & Record<string, string>;
};

/** What docusaurus.config.ts works out at build time (`customFields`). */
export const useSiteInfo = () =>
  useDocusaurusContext().siteConfig.customFields as SiteInfo;
