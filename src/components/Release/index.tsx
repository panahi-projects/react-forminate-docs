import Link from "@docusaurus/Link";
import Translate from "@docusaurus/Translate";
import { useDateTimeFormat } from "@docusaurus/theme-common/internal";
import { useSiteInfo } from "../useSiteInfo";
import styles from "./styles.module.css";

const CHANGELOG =
  "https://github.com/panahi-projects/react-forminate/blob/main/CHANGELOG.md";

/** The line at the top of the changelog page. */
export function LatestVersion() {
  const { libraryVersion } = useSiteInfo();
  return (
    <p>
      <Translate
        id="changelog.latestVersion"
        values={{
          version: (
            <strong>
              <bdi>{libraryVersion}</bdi>
            </strong>
          ),
        }}
      >
        {"Latest stable version: {version}"}
      </Translate>
    </p>
  );
}

/** Date and links of one release; `date` is the one in the library's changelog. */
export function ReleaseInfo({
  version,
  date,
}: {
  version: string;
  date: string;
}) {
  const { libraryVersion } = useSiteInfo();
  const format = useDateTimeFormat({
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  // GitHub's anchor for "## [1.3.0] - 2026-12-26"
  const anchor = `${version.replace(/\./g, "")}---${date}`;
  return (
    <p className={styles.info}>
      {version === libraryVersion && (
        <span className={styles.latest}>
          <Translate id="changelog.latest">Latest</Translate>
        </span>
      )}
      <time dateTime={date}>{format.format(new Date(date))}</time>
      <Link href={`https://www.npmjs.com/package/react-forminate/v/${version}`}>
        <bdi>npm {version}</bdi>
      </Link>
      <Link href={`${CHANGELOG}#${anchor}`}>
        <Translate id="changelog.fullNotes">All details on GitHub</Translate>
      </Link>
    </p>
  );
}
