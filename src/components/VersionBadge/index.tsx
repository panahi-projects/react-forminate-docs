import Link from "@docusaurus/Link";
import { translate } from "@docusaurus/Translate";
import { useSiteInfo } from "../useSiteInfo";
import styles from "./styles.module.css";

export default function VersionBadge() {
  const { libraryVersion: version } = useSiteInfo();
  return (
    <Link
      to="/changelog"
      className={styles.badge}
      aria-label={translate(
        {
          id: "navbar.version",
          message: "v{version}, the latest stable version: see the changelog",
        },
        { version }
      )}
    >
      <bdi>v{version}</bdi>
    </Link>
  );
}
