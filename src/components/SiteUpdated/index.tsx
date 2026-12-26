import Translate from "@docusaurus/Translate";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { useSiteInfo } from "../useSiteInfo";

export default function SiteUpdated() {
  const { currentLocale } = useDocusaurusContext().i18n;
  const { updatedAt } = useSiteInfo();
  return (
    <Translate
      id="site.updated"
      values={{
        date: (
          <time dateTime={updatedAt.iso}>
            {updatedAt[currentLocale] ?? updatedAt.en}
          </time>
        ),
      }}
    >
      {"Site updated {date}"}
    </Translate>
  );
}
